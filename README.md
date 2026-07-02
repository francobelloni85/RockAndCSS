# RockAndCSS - Banda Bassotti Fan Site & CMS

Un progetto ibrido che unisce un velocissimo sito web front-end (Single Page Application) dedicato alla storica band ska-punk **Banda Bassotti**, e un backend personalizzato in **C# (ASP.NET Core 8 Razor Pages)** che funge da Content Management System (CMS) per gestire tutti i contenuti tramite un'interfaccia di amministrazione grafica.

## 🏗 Architettura

Il progetto è diviso in due "anime" principali per garantire massime prestazioni lato utente e massima comodità lato amministratore:

1. **Frontend (Sito Pubblico)**
   - Situato interamente nella cartella `wwwroot`.
   - **Tecnologie**: HTML5, Vanilla JavaScript (ES Modules), CSS (Vanilla).
   - È una Single Page Application (SPA) leggerissima che carica le pagine istantaneamente.
   - Legge i dati dinamicamente dai file JSON presenti nella cartella `wwwroot/data/`.

2. **Backend (Dashboard CMS)**
   - Costruito in **C# / .NET 8** utilizzando ASP.NET Core Razor Pages.
   - Fornisce un'area riservata (sotto il percorso `/Admin`) protetta da password.
   - Intercetta i salvataggi dai form grafici e aggiorna, crea o elimina direttamente i dati all'interno dei file JSON.
   - **Zero-Database**: Nessun database SQL richiesto, tutto il contenuto risiede nei file JSON, rendendo il sito super portatile e facilissimo da backuppare.

## ✨ Funzionalità

- **Discografia Completa**: Gestione album con tracklist e form dinamici.
- **Testi delle Canzoni**: Editor testi con supporto per link esterni (YouTube, Lyrics).
- **Concerti (Live Storici)**: Tracciamento delle date live passate e future.
- **Blog (News & Recensioni)**: Editor articoli con supporto per la formattazione HTML.
- **Galleria Fotografica e Video**: Catalogo multimediale aggiornabile in tempo reale.
- **Biografia**: Timeline storica e gestione attiva dei componenti della band.

## 🚀 Sviluppo in Locale

### Requisiti
- [SDK di .NET 8](https://dotnet.microsoft.com/download/dotnet/8.0) installato sul PC.

### Avvio Veloce
1. Apri il terminale nella cartella principale del progetto.
2. Lancia il comando:
   ```bash
   dotnet run
   ```
3. Apri il browser e naviga su `http://localhost:5000` (o l'URL mostrato nel terminale) per vedere il sito pubblico.
4. Per accedere all'area di amministrazione, vai all'indirizzo `http://localhost:5000/Admin/Login`.

### Credenziali di Accesso
Di base, l'accesso alla dashboard è protetto dalla seguente password, configurata nel file `appsettings.json`:
- **Password**: `admin123`
*(Ricordati di cambiarla in produzione!)*

## 📦 Pubblicazione su Server (Windows Server / IIS)

Per portare il sito online su un server Windows con IIS:

1. **Compila il pacchetto ottimizzato** eseguendo questo comando:
   ```bash
   dotnet publish -c Release -o ./publish
   ```
2. **Prepara il Server**: Assicurati di aver installato sul server Windows il **.NET 8 Hosting Bundle**.
3. **Copia i file**: Prendi l'intero contenuto della cartella `publish` appena generata e copialo nella cartella web del server (es. `C:\inetpub\wwwroot\MioSito`).
4. **Configura IIS**:
   - Crea un nuovo Website puntando a quella cartella.
   - Nel pannello "Application Pools", imposta il pool del tuo sito su **"No Managed Code"** (Nessun codice gestito).
5. **Permessi Cartelle**: Fai clic destro sulla cartella `wwwroot/data` e assicurati che l'utente `IIS_IUSRS` (o l'Application Pool Identity) abbia i permessi di **Lettura e Scrittura** (Modifica), altrimenti non potrai salvare le modifiche dal CMS. 
6. Verifica che l'utente abbia gli stessi permessi di scrittura anche sul file `admin_audit.log` nella root directory.

---
*Progettato e costruito con passione per la Banda Bassotti. "Avanti uniti!"*

🔗 **Repository GitHub:** [https://github.com/francobelloni85/RockAndCSS](https://github.com/francobelloni85/RockAndCSS)
