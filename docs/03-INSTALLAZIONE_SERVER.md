# Installazione server

## 1. Architettura di pubblicazione

Olivetti Vivo è una web app statica. In produzione si pubblica il contenuto di
`dist/`; non serve un processo Node permanente e non esiste un backend.

Opzioni incluse:

1. Nginx su Ubuntu/Debian, consigliata.
2. Container Docker con Nginx.
3. IIS su Windows Server.

Non usare `vite preview` come server di produzione: è uno strumento di
anteprima locale.

## 2. Prerequisiti comuni

- nome DNS, per esempio `olivetti.example.it`;
- accesso amministrativo al server;
- porta 80 e preferibilmente 443;
- HTTPS per service worker e PWA;
- archivio ZIP e relativo file `.sha256`.

Verificare lo ZIP su PowerShell:

```powershell
Get-FileHash .\OlivettiVivo_NuovaInterfaccia_prototype-2026-07-29.zip -Algorithm SHA256
```

Verificare su Linux:

```bash
sha256sum OlivettiVivo_NuovaInterfaccia_prototype-2026-07-29.zip
```

Il valore deve coincidere con il file `.sha256`.

## 3. Usare la build già inclusa

Se non si devono cambiare sorgenti:

```bash
unzip OlivettiVivo_NuovaInterfaccia_prototype-2026-07-29.zip
cd OlivettiVivo_NuovaInterfaccia_prototype-2026-07-29
```

La cartella da pubblicare è `dist/`. Node.js e `node_modules` non sono
necessari sul server.

## 4. Rigenerare la build sul server

Consigliato Node.js 24 LTS.

```bash
node --version
npm install --global pnpm@11.9.0
pnpm --version
CI=true pnpm install --frozen-lockfile
pnpm test
pnpm build
```

I browser Playwright non sono necessari su un server di sola pubblicazione.
Per eseguire anche l'E2E:

```bash
pnpm setup:e2e:deps
pnpm test:e2e
```

## 5. Opzione A: Nginx su Ubuntu/Debian

### 5.1 Installare Nginx

```bash
sudo apt update
sudo apt install -y nginx rsync unzip
sudo systemctl enable --now nginx
sudo systemctl status nginx --no-pager
```

### 5.2 Creare la directory applicativa

```bash
sudo mkdir -p /var/www/olivetti-vivo/releases/prototype-2026-07-29
sudo chown -R "$USER":www-data /var/www/olivetti-vivo
```

### 5.3 Copiare la build

Dalla root del pacchetto:

```bash
rsync -av --delete dist/ /var/www/olivetti-vivo/releases/prototype-2026-07-29/
ln -sfn /var/www/olivetti-vivo/releases/prototype-2026-07-29 /var/www/olivetti-vivo/current
```

Permessi:

```bash
sudo find /var/www/olivetti-vivo -type d -exec chmod 755 {} \;
sudo find /var/www/olivetti-vivo -type f -exec chmod 644 {} \;
```

### 5.4 Installare la configurazione

```bash
sudo cp deploy/nginx/olivetti-vivo.conf /etc/nginx/sites-available/olivetti-vivo
sudo ln -sfn /etc/nginx/sites-available/olivetti-vivo /etc/nginx/sites-enabled/olivetti-vivo
sudo rm -f /etc/nginx/sites-enabled/default
```

Aprire il file e sostituire:

```text
server_name _;
```

con il dominio reale, per esempio:

```text
server_name olivetti.example.it;
```

Verificare e ricaricare:

```bash
sudo nginx -t
sudo systemctl reload nginx
curl -I http://127.0.0.1/
```

### 5.5 Firewall

Se UFW è attivo:

```bash
sudo ufw allow 'Nginx Full'
sudo ufw status
```

### 5.6 HTTPS

Con un dominio già puntato al server:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d olivetti.example.it
sudo certbot renew --dry-run
```

Il service worker PWA richiede HTTPS fuori da localhost.

## 6. Aggiornamento Nginx

Esempio nuova release:

```bash
export RELEASE_ID=prototype-2026-08-15
sudo mkdir -p "/var/www/olivetti-vivo/releases/$RELEASE_ID"
sudo chown "$USER":www-data "/var/www/olivetti-vivo/releases/$RELEASE_ID"
rsync -av --delete dist/ "/var/www/olivetti-vivo/releases/$RELEASE_ID/"
ln -sfn "/var/www/olivetti-vivo/releases/$RELEASE_ID" /var/www/olivetti-vivo/current
sudo nginx -t
sudo systemctl reload nginx
```

Controllare:

```bash
curl -fsS https://olivetti.example.it/ >/dev/null
curl -I https://olivetti.example.it/sw.js
```

## 7. Rollback Nginx

Elencare le release:

```bash
ls -la /var/www/olivetti-vivo/releases
```

Riattivare la precedente:

```bash
ln -sfn /var/www/olivetti-vivo/releases/RELEASE_PRECEDENTE /var/www/olivetti-vivo/current
sudo nginx -t
sudo systemctl reload nginx
```

## 8. Opzione B: Docker

Prerequisiti:

```bash
docker --version
docker compose version
```

Build e avvio:

```bash
docker compose -f deploy/compose.yaml build --pull
docker compose -f deploy/compose.yaml up -d
docker compose -f deploy/compose.yaml ps
```

L'app risponde per default su:

```text
http://SERVER:8080/#/explore
```

Cambiare porta:

```bash
OLIVETTI_PORT=8088 docker compose -f deploy/compose.yaml up -d
```

Log e controllo:

```bash
docker compose -f deploy/compose.yaml logs --tail=100
curl -I http://127.0.0.1:8080/
```

Aggiornamento:

```bash
docker compose -f deploy/compose.yaml build --pull --no-cache
docker compose -f deploy/compose.yaml up -d
```

Arresto:

```bash
docker compose -f deploy/compose.yaml down
```

Per Internet pubblico posizionare un reverse proxy TLS davanti alla porta
container oppure integrare il container nella piattaforma aziendale.

## 9. Opzione C: Windows Server e IIS

### 9.1 Installare IIS

PowerShell amministrativo:

```powershell
Install-WindowsFeature Web-Server,Web-Static-Content,Web-Default-Doc -IncludeManagementTools
Import-Module WebAdministration
```

### 9.2 Copiare i file

```powershell
New-Item -ItemType Directory -Force -Path 'C:\inetpub\olivetti-vivo'
Copy-Item -Path '.\dist\*' -Destination 'C:\inetpub\olivetti-vivo' -Recurse -Force
Copy-Item -Path '.\deploy\iis\web.config' -Destination 'C:\inetpub\olivetti-vivo\web.config' -Force
```

### 9.3 Creare il sito

```powershell
New-Website `
  -Name 'OlivettiVivo' `
  -PhysicalPath 'C:\inetpub\olivetti-vivo' `
  -Port 8080 `
  -Force

Start-Website -Name 'OlivettiVivo'
Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:8080/'
```

Per porta 80 e dominio aziendale configurare binding e certificato secondo le
policy IIS interne.

## 10. Cache e aggiornamenti PWA

Regole importanti:

- `index.html`, `sw.js` e `manifest.webmanifest` non devono avere cache lunga;
- gli asset con hash in `assets/` possono avere cache di un anno;
- dopo una release attendere l'attivazione del nuovo service worker;
- durante il collaudo usare hard reload se il browser mostra la build vecchia.

## 11. Verifica post-deployment

```bash
curl -I https://olivetti.example.it/
curl -I https://olivetti.example.it/manifest.webmanifest
curl -I https://olivetti.example.it/sw.js
curl -I https://olivetti.example.it/media/storia/palazzo-01.jpg
```

Aprire:

```text
https://olivetti.example.it/#/explore
https://olivetti.example.it/#/category/architettura
https://olivetti.example.it/#/question/architettura-visione
https://olivetti.example.it/#/story/palazzo-uffici
```

Eseguire infine la checklist in `docs/04-QA_E_COLLAUDO.md`.

## 12. Fonti operative

- Node.js release status: `https://nodejs.org/en/about/previous-releases`
- Vite static deploy: `https://vite.dev/guide/static-deploy.html`
- Nginx static content: `https://nginx.org/en/docs/beginners_guide.html`
- Docker Engine Ubuntu: `https://docs.docker.com/engine/install/ubuntu/`
- Docker Compose: `https://docs.docker.com/compose/install/linux/`
