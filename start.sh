#!/bin/bash
cd ~/task-manager
docker compose up -d
echo "Attente du démarrage..."
sleep 15
echo ""
echo "======================================"
echo " Frontend : http://localhost:4200"
echo " Backend  : http://localhost:8082/api/tasks"
echo "======================================"
firefox http://localhost:4200 &
