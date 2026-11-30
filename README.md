# Task Manager (Angular + Spring Boot + PostgreSQL)

## 1. Prérequis (Ubuntu)

```bash
sudo apt update
sudo apt install -y openjdk-17-jdk maven postgresql postgresql-contrib nodejs npm
sudo npm install -g @angular/cli
```

Angular récent demande Node 20.19+ ou 22+. Vérifie avec `node -v`.
Si ta version est trop ancienne, installe Node 22 via nvm :

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
# ferme/rouvre le terminal puis :
nvm install 22
```

## 2. Base de données

```bash
sudo systemctl start postgresql
sudo -u postgres psql
```

Dans psql :

```sql
CREATE DATABASE taskdb;
CREATE USER taskuser WITH PASSWORD 'taskpass';
GRANT ALL PRIVILEGES ON DATABASE taskdb TO taskuser;
\c taskdb
GRANT ALL ON SCHEMA public TO taskuser;
\q
```

## 3. Lancer le backend (terminal 1)

```bash
cd backend
mvn spring-boot:run
```

Test : `curl http://localhost:8080/api/tasks` (doit retourner `[]`).

## 4. Lancer le frontend (terminal 2)

```bash
cd frontend
npm install
ng serve
```

Ouvre http://localhost:4200

## Dépannage

- **CORS** : le backend autorise `http://localhost:4200` (voir `TaskController`).
- **Connection refused (DB)** : `sudo systemctl start postgresql`.
- **password authentication failed** : vérifie `backend/src/main/resources/application.properties`.
- **Port 8080 occupé** : `sudo lsof -i :8080` puis `kill -9 <PID>`.
- **Version de Java** : `java -version` doit afficher 17.

## Lancer le projet

    docker compose up --build -d

- Frontend : http://localhost:4200
- Backend : http://localhost:8082/api/tasks
- Prometheus : http://localhost:9090
- Grafana : http://localhost:3001 (admin / admin)
- Jenkins : http://localhost:8081
