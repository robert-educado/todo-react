#
# Server
#

npm init -y
npm install express

npm run dev      

npm install -D typescript tsx @types/node @types/express

Generera en tsconfig.json - denna styr hur TypeScript beter sig:

npx tsc --init

npm run build           bygger applikation till en /dist-katalog
npm run dev             kör applikationen i utvecklingsläge/utvecklingserver
npm start               kör applikation i icke-utveckling, från /dist-katalogen


#
# Klient
#

npm create vite@latest client



