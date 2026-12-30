import requests,json,time
U='https://api.steampowered.com/IUserReviewsService/GetAppReviews/v1/'
O=requests.Session()
def al(app,cursor='*',**k):
    p=dict(appid=app,languages=['turkish'],filter=1,purchase_type=1,num_per_page=100,filter_offtopic_activity=False,cursor=cursor,**k)
    for i in range(6):
        r=O.get(U,params={'input_json':json.dumps(p)},timeout=30)
        if r.status_code==200: return r.json()['response']
        time.sleep(5*(i+1))
    raise SystemExit(f'{r.status_code}')
OYUN={570:'Dota 2',730:'CS:GO / CS2',578080:'PUBG',252490:'Rust',1172470:'Apex',271590:'GTA V',359550:'R6 Siege',381210:'Dead by Daylight',2357570:'Overwatch',2767030:'Marvel Rivals',230410:'Warframe',444090:'Paladins',386360:'Smite',252950:'Rocket League',1085660:'Destiny 2',582660:'Black Desert',306130:'ESO',1599340:'Lost Ark',238960:'Path of Exile',48700:'Mount&Blade Warband'}
if __name__=='__main__':
    t=0
    for a,n in OYUN.items():
        r=al(a);x=r['total_matching'];t+=x;v=r.get('reviews',[]);print(n,x,time.strftime('%Y-%m-%d',time.gmtime(v[-1]['timestamp_created'])) if v else '');time.sleep(.7)
    print('toplam',t)
