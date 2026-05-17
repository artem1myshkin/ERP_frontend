#!/bin/bash

set -e

echo "Загрузка последней версии frontend'а из репозитория"
git pull

echo "Удаление старого образа (если существует)"
docker image rm -f refresh-web:latest || true

echo "Создание нового образа"
docker build -t refresh-web:latest .

echo "Экспорт образа в k8s"
docker save "refresh-web:latest" > "refresh-web.tar"
sudo ctr -n k8s.io images import "refresh-web.tar"
rm "refresh-web.tar"

echo "Применение Deployment и Service в Kubernetes"
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml

echo "Перезапуск Deployment для применения нового образа"
kubectl rollout restart deployment refresh-web