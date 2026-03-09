#!/bin/bash
set -e

echo "🚀 Starting Campus Pro Deployment..."

# 1. 停止并删除旧容器
echo "📦 Stopping old container..."
docker stop campus-ai || true
docker rm campus-ai || true

# 2. 构建新镜像
echo "🔨 Building new image..."
docker build -t campus-ai .

# 3. 启动新容器
echo "✨ Starting new container..."
docker run -d \
  -p 3000:3000 \
  --name campus-ai \
  --restart unless-stopped \
  -e NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co" \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key" \
  -e DIFY_API_URL="http://your-server-ip/v1" \
  -e DIFY_API_KEY="your-dify-api-key" \
  campus-ai

echo "✅ Deployment successful! Campus Pro is running on port 3000."
