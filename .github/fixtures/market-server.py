import json
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer

class MarketFixture(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path.split('?')[0] != '/public-api/v3/cryptocurrency/listings/latest':
            return self.send_error(404)
        coins = [('Ethereum', 'ETH', 3500, 2.5), ('Solana', 'SOL', 100, 0), ('Bitcoin', 'BTC', 64000, 2.5)]
        stamp = datetime.now(timezone.utc).isoformat()
        data = [{'name': name, 'symbol': symbol, 'cmc_rank': rank, 'quote': [{
            'symbol': 'USD', 'price': price, 'percent_change_24h': change,
            'last_updated': stamp
        }]} for rank, (name, symbol, price, change) in enumerate(coins, start=1)]
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps({'data': data}).encode())

HTTPServer(('127.0.0.1', 18181), MarketFixture).serve_forever()
