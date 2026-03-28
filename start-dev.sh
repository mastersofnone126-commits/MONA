#!/bin/bash
export PATH="/Users/Sizza/.nvm/versions/node/v20.20.2/bin:$PATH"
cd "/Users/Sizza/Claude Code MONA/mona"
exec npm run dev -- --host --port "${PORT:-5173}"
