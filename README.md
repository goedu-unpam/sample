# GoLearn - AI Powered LMS

This is a modern, AI-powered learning management system built with Next.js, Firebase, and Genkit.

## Repository
Project ini terkoneksi dengan: `git@github.com:goedu-unpam/sample.git`

## Getting Started

1.  **Clone the repository (jika bekerja secara lokal):**
    ```bash
    git clone git@github.com:goedu-unpam/sample.git
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Genkit UI (untuk testing AI):**
    ```bash
    npm run genkit:dev
    ```

## Troubleshooting Git
Jika Anda menemui error "divergent branches" saat melakukan `git pull`, jalankan perintah berikut:

1. Tentukan strategi merge:
   ```bash
   git config pull.rebase false
   ```

2. Pull dengan mengizinkan riwayat yang berbeda:
   ```bash
   git pull origin main --allow-unrelated-histories
   ```

## Features
- AI Personalized Study Plans
- Dynamic Resource Recommendations
- Interactive Discussion Forum
- Student Performance Analysis (AI Agent)
