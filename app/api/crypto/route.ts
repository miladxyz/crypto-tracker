export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const start = searchParams.get('start') || '1';
    const limit = searchParams.get('limit') || '50';

    const url = new URL('https://api.coinmarketcap.com/data-api/v3/cryptocurrency/listing');
    url.searchParams.append('start', start);
    url.searchParams.append('limit', limit);
    url.searchParams.append('sortBy', 'rank');
    url.searchParams.append('sortType', 'desc');
    url.searchParams.append('convert', 'USD,BTC,ETH');
    url.searchParams.append('cryptoType', 'all');
    url.searchParams.append('tagType', 'all');
    url.searchParams.append('audited', 'false');
    url.searchParams.append('aux', 'ath,atl,high24h,low24h,num_market_pairs,cmc_rank');

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error('Failed to fetch');
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}