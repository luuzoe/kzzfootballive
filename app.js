/* KZZ Football Live — client-side app.
   Live data: ESPN public scoreboard/standings API (scores only, no video streams).
   Predictions: local predictions.json (edit the file, re-upload to update). */

const LEAGUES = [
  { id: 'eng.1', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png',          name: 'Premier League',   mm: 'အင်္ဂလန် ပရီးမီးယားလိဂ်', icon: '🇬🇧', country: 'England', countryMm: 'အင်္ဂလန်' },
  { id: 'esp.1', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/15.png',          name: 'La Liga',          mm: 'စပိန် လာလီဂါ',           icon: '🇪🇸', country: 'Spain', countryMm: 'စပိန်' },
  { id: 'ita.1', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/12.png',          name: 'Serie A',          mm: 'အီတလီ စီးရီးအေ',          icon: '🇮🇹', country: 'Italy', countryMm: 'အီတလီ' },
  { id: 'ger.1', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/10.png',          name: 'Bundesliga',       mm: 'ဂျာမနီ ဘွန်ဒက်စ်လီဂါ',    icon: '🇩🇪', country: 'Germany', countryMm: 'ဂျာမနီ' },
  { id: 'fra.1', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/9.png',          name: 'Ligue 1',          mm: 'ပြင်သစ် လီဂူး ၁',         icon: '🇫🇷', country: 'France', countryMm: 'ပြင်သစ်' },
  { id: 'ned.1', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/11.png',          name: 'Eredivisie',       mm: 'နယ်သာလန် အရီဒီဗီစီ',      icon: '🇳🇱', country: 'Netherlands', countryMm: 'နယ်သာလန်' },
  { id: 'por.1', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/14.png',          name: 'Primeira Liga',    mm: 'ပေါ်တူဂီ ပရိုင်းရာလီဂါ',   icon: '🇵🇹', country: 'Portugal', countryMm: 'ပေါ်တူဂီ' },
  { id: 'uefa.champions', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2.png', name: 'Champions League', mm: 'ချန်ပီယံလိဂ်',            icon: '⭐', country: 'Europe', countryMm: 'ဥရောပ' },
  { id: 'uefa.europa', core: true, logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2310.png',   name: 'Europa League',    mm: 'ယူရိုပါလိဂ်',             icon: '🟠', country: 'Europe', countryMm: 'ဥရောပ' },
  { id: 'eng.2', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/24.png', name: 'Championship', mm: 'အင်္ဂလန် ချန်ပီယံရှစ်', icon: '🇬🇧', country: 'England', countryMm: 'အင်္ဂလန်' },
  { id: 'eng.fa', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/40.png', name: 'FA Cup', mm: 'အင်္ဂလန် FA ဖလား', icon: '🇬🇧', country: 'England', countryMm: 'အင်္ဂလန်' },
  { id: 'eng.league_cup', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/41.png', name: 'EFL Cup', mm: 'အင်္ဂလန် EFL ဖလား', icon: '🇬🇧', country: 'England', countryMm: 'အင်္ဂလန်' },
  { id: 'sco.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/45.png', name: 'Scottish Premiership', mm: 'စကော့တလန် ပရီးမီးယားရှစ်', icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', country: 'Scotland', countryMm: 'စကော့တလန်' },
  { id: 'tur.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/18.png', name: 'Süper Lig', mm: 'တူရကီ စူပါလိဂ်', icon: '🇹🇷', country: 'Turkey', countryMm: 'တူရကီ' },
  { id: 'bel.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/6.png', name: 'Belgian Pro League', mm: 'ဘယ်လ်ဂျီယံ ပရိုလိဂ်', icon: '🇧🇪', country: 'Belgium', countryMm: 'ဘယ်လ်ဂျီယံ' },
  { id: 'aut.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/5.png', name: 'Austrian Bundesliga', mm: 'ဩစတြီးယား ဘွန်ဒက်စ်လီဂါ', icon: '🇦🇹', country: 'Austria', countryMm: 'ဩစတြီးယား' },
  { id: 'sui.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/17.png', name: 'Swiss Super League', mm: 'ဆွစ်ဇာလန် စူပါလိဂ်', icon: '🇨🇭', country: 'Switzerland', countryMm: 'ဆွစ်ဇာလန်' },
  { id: 'gre.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/98.png', name: 'Greek Super League', mm: 'ဂရိ စူပါလိဂ်', icon: '🇬🇷', country: 'Greece', countryMm: 'ဂရိ' },
  { id: 'den.1', logo: '', name: 'Danish Superliga', mm: 'ဒိန်းမတ် စူပါလီဂါ', icon: '🇩🇰', country: 'Denmark', countryMm: 'ဒိန်းမတ်' },
  { id: 'nor.1', logo: '', name: 'Norwegian Eliteserien', mm: 'နော်ဝေ အီလစ်ဆီးရီးရင်', icon: '🇳🇴', country: 'Norway', countryMm: 'နော်ဝေ' },
  { id: 'swe.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/16.png', name: 'Swedish Allsvenskan', mm: 'ဆွီဒင် အားလ်ဗင်စကန်', icon: '🇸🇪', country: 'Sweden', countryMm: 'ဆွီဒင်' },
  { id: 'cze.1', logo: '', name: 'Czech First League', mm: 'ချက်ခ် ပထမလိဂ်', icon: '🇨🇿', country: 'Czechia', countryMm: 'ချက်ခ်' },
  { id: 'rou.1', logo: '', name: 'Romanian Liga I', mm: 'ရိုမေးနီးယား လီဂါ ၁', icon: '🇷🇴', country: 'Romania', countryMm: 'ရိုမေးနီးယား' },
  { id: 'usa.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/19.png', name: 'MLS', mm: 'အမေရိကန် MLS', icon: '🇺🇸', country: 'USA', countryMm: 'အမေရိကန်' },
  { id: 'bra.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/85.png', name: 'Brazilian Serie A', mm: 'ဘရာဇီး စီးရီးအေ', icon: '🇧🇷', country: 'Brazil', countryMm: 'ဘရာဇီး' },
  { id: 'arg.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/1.png', name: 'Argentina Primera', mm: 'အာဂျင်တီးနား ပရီမဲရာ', icon: '🇦🇷', country: 'Argentina', countryMm: 'အာဂျင်တီးနား' },
  { id: 'mex.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/22.png', name: 'Liga MX', mm: 'မက္ကဆီကို လီဂါ MX', icon: '🇲🇽', country: 'Mexico', countryMm: 'မက္ကဆီကို' },
  { id: 'ksa.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2488.png', name: 'Saudi Pro League', mm: 'ဆော်ဒီ ပရိုလိဂ်', icon: '🇸🇦', country: 'Saudi Arabia', countryMm: 'ဆော်ဒီအာရေဗျ' },
  { id: 'jpn.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2199.png', name: 'J1 League', mm: 'ဂျပန် J1 လိဂ်', icon: '🇯🇵', country: 'Japan', countryMm: 'ဂျပန်' },
  { id: 'aus.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/1308.png', name: 'A-League', mm: 'ဩစတြေးလျ A လိဂ်', icon: '🇦🇺', country: 'Australia', countryMm: 'ဩစတြေးလျ' },
  { id: 'chn.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2350.png', name: 'Chinese Super League', mm: 'တရုတ် စူပါလိဂ်', icon: '🇨🇳', country: 'China', countryMm: 'တရုတ်' },
  { id: 'ind.1', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2334.png', name: 'Indian Super League', mm: 'အိန္ဒိယ စူပါလိဂ်', icon: '🇮🇳', country: 'India', countryMm: 'အိန္ဒိယ' },
  { id: 'uefa.europa.conf', logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/20296.png', name: 'Conference League', mm: 'ကွန်ဖရင့်လိဂ်', icon: '🟢', country: 'Europe', countryMm: 'ဥရောပ' },
];
const CORE_LEAGUES = LEAGUES.filter((l) => l.core);

// Team name -> league id (built 2026-10-25 from ESPN standings + teams_mm.json).
// News/transfers items carry no league field, so their league is derived from team names in the text.
const TEAM_LEAGUE = {"fulham":"eng.1","ဖူလ်ဟမ်":"eng.1","brighton & hove albion":"eng.1","ဘရိုက်တန်":"eng.1","tottenham hotspur":"eng.1","စပါး":"eng.1","coventry city":"eng.1","ကိုဗင်ထရီစီးတီး":"eng.1","afc bournemouth":"eng.1","ဘုန်းမောက်":"eng.1","newcastle united":"eng.1","နယူးကာဆယ်":"eng.1","brentford":"eng.1","ဘရန့်ဖို့ဒ်":"eng.1","liverpool":"eng.1","လီဗာပူး":"eng.1","manchester city":"eng.1","မန်စီးတီး":"eng.1","leeds united":"eng.1","လိဒ်စ်ယူနိုက်တက်":"eng.1","hull city":"eng.1","ဟားလ်စီးတီး":"eng.1","ipswich town":"eng.1","အစ်ဝစ်ချ်":"eng.1","arsenal":"eng.1","အာဆင်နယ်":"eng.1","sunderland":"eng.1","ဆန်းဒါးလန်း":"eng.1","nottingham forest":"eng.1","နော်တင်ဟမ်ဖောရက်စ်":"eng.1","manchester united":"eng.1","မန်ယူ":"eng.1","crystal palace":"eng.1","ခရစ္စတယ်ပဲလေ့စ်":"eng.1","everton":"eng.1","အဲဗာတန်":"eng.1","aston villa":"eng.1","အက်စတွန်ဗီလာ":"eng.1","chelsea":"eng.1","ချယ်လ်ဆီး":"eng.1","espanyol":"esp.1","အက်စ်ပန်ညောလ်":"esp.1","atlético madrid":"esp.1","အက်သလက်တီကိုမက်ဒရစ်":"esp.1","sevilla":"esp.1","ဆီဗီလာ":"esp.1","deportivo":"esp.1","ဒီပို့တီဗို":"esp.1","racing santander":"esp.1","ရေးစင်းဆန်တန်ဒါး":"esp.1","real betis":"esp.1","ရီးရဲလ်ဘက်တစ်":"esp.1","elche":"esp.1","အဲလ်ချီ":"esp.1","real madrid":"esp.1","ရီးယဲလ်":"esp.1","villarreal":"esp.1","ဗီလာရီးရဲလ်":"esp.1","celta vigo":"esp.1","ဆယ်လ်တာဗီဂို":"esp.1","levante":"esp.1","လီဗန်တေး":"esp.1","osasuna":"esp.1","အိုဆာဆူနာ":"esp.1","real sociedad":"esp.1","ရီးရဲလ်ဆိုစီဒက်":"esp.1","málaga":"esp.1","မာလာဂါ":"esp.1","valencia":"esp.1","ဗလန်စီယာ":"esp.1","rayo vallecano":"esp.1","ရာယိုဗယ်လီကာနို":"esp.1","alavés":"esp.1","အလာဗတ်စ်":"esp.1","getafe":"esp.1","ဂီတာဖေး":"esp.1","barcelona":"esp.1","ဘာစီလိုနာ":"esp.1","athletic club":"esp.1","အက်သလတစ်ဘီလ်ဘာအို":"esp.1","venezia":"ita.1","ဗင်နီဇီယာ":"ita.1","genoa":"ita.1","ဂျီနိုအာ":"ita.1","fiorentina":"ita.1","ဖီအိုရင်တီးနား":"ita.1","parma":"ita.1","ပါးမား":"ita.1","juventus":"ita.1","ဂျူဗင်တပ်စ်":"ita.1","napoli":"ita.1","နာပိုလီ":"ita.1","atalanta":"ita.1","အတ္တလန္တာ":"ita.1","torino":"ita.1","တိုရီနို":"ita.1","udinese":"ita.1","အူဒီနီဆီ":"ita.1","como":"ita.1","ကိုမို":"ita.1","sassuolo":"ita.1","ဆာဆူအိုလို":"ita.1","ac milan":"ita.1","အေစီမီလန်":"ita.1","cagliari":"ita.1","ကာဂလီယာရီ":"ita.1","internazionale":"ita.1","အင်တာ":"ita.1","bologna":"ita.1","ဘိုလော့နာ":"ita.1","monza":"ita.1","မွန်ဇာ":"ita.1","lecce":"ita.1","လက်ချီ":"ita.1","as roma":"ita.1","ရိုးမား":"ita.1","frosinone":"ita.1","ဖရိုစီနိုနီ":"ita.1","lazio":"ita.1","လာဇီယို":"ita.1","rb leipzig":"ger.1","လိုက်ပ်ဇစ်":"ger.1","eintracht frankfurt":"ger.1","ဖရန့်ဖတ်":"ger.1","fc augsburg":"ger.1","အော့စ်ဘတ်":"ger.1","hamburg sv":"ger.1","ဟမ်းဘတ်":"ger.1","1. fc union berlin":"ger.1","ယူနီယံဘာလင်":"ger.1","tsg hoffenheim":"ger.1","ဟော့ဖန်ဟိမ်း":"ger.1","schalke 04":"ger.1","ရှော်ကေး":"ger.1","sc paderborn 07":"ger.1","ပါဒါဘွန်း":"ger.1","borussia mönchengladbach":"ger.1","ဂလက်ဘတ်":"ger.1","fc cologne":"ger.1","ကိုလုံး":"ger.1","mainz":"ger.1","မိန့်ဇ်":"ger.1","vfb stuttgart":"ger.1","စတုဂတ်":"ger.1","werder bremen":"ger.1","ဝါဒါဘရီမင်":"ger.1","bayer leverkusen":"ger.1","လီဗာကူဆင်":"ger.1","bayern munich":"ger.1","ဘိုင်ယန်":"ger.1","sv elversberg":"ger.1","အဲလ်ဗားစ်ဘတ်":"ger.1","sc freiburg":"ger.1","ဖရိုင်းဘတ်":"ger.1","borussia dortmund":"ger.1","ဒေါ့မန်":"ger.1","lille":"fra.1","လိုင်လီ":"fra.1","paris fc":"fra.1","ပဲရစ်အက်ဖ်စီ":"fra.1","lens":"fra.1","လန့်စ်":"fra.1","angers":"fra.1","အွန်ဂျေး":"fra.1","lorient":"fra.1","လိုရီယန့်":"fra.1","as monaco":"fra.1","မိုနာကို":"fra.1","strasbourg":"fra.1","စထရာ့စ်ဘတ်":"fra.1","paris saint-germain":"fra.1","ပီအက်စ်ဂျီ":"fra.1","stade rennais":"fra.1","ရန်းစ်":"fra.1","brest":"fra.1","ဘရက်စ်":"fra.1","aj auxerre":"fra.1","အောက်ဆဲ":"fra.1","troyes":"fra.1","ထရွာ":"fra.1","le havre ac":"fra.1","လဟာဗေး":"fra.1","nice":"fra.1","နိစ်":"fra.1","le mans":"fra.1","လမန်း":"fra.1","lyon":"fra.1","လိုင်ယွန်":"fra.1","marseille":"fra.1","မာဆေး":"fra.1","toulouse":"fra.1","တူးလူး":"fra.1","heerenveen":"ned.1","ဟီရန်ဗိန်း":"ned.1","fc twente":"ned.1","ထွမ်တေး":"ned.1","fc utrecht":"ned.1","ယူထရက်ချ်":"ned.1","pec zwolle":"ned.1","ဇဝူးလီ":"ned.1","feyenoord rotterdam":"ned.1","ဖီယင်နော့":"ned.1","fc groningen":"ned.1","ဂရိုနင်ဂန်":"ned.1","sparta rotterdam":"ned.1","စပါတာရော့တာဒမ်":"ned.1","nec nijmegen":"ned.1","နိုင်မီဂန်":"ned.1","fortuna sittard":"ned.1","ဖော်ကျူနာစစ်တာ့ဒ်":"ned.1","ado den haag":"ned.1","ဒန်ဟက်":"ned.1","willem ii":"ned.1","ဝီလျံနှစ်":"ned.1","psv eindhoven":"ned.1","ပီအက်စ်ဗီ":"ned.1","sc cambuur":"ned.1","ကမ်ဘူး":"ned.1","excelsior":"ned.1","အက်ဆဲလ်ရှာ":"ned.1","telstar":"ned.1","တဲလ်စတာ":"ned.1","ajax amsterdam":"ned.1","အေဂျက်စ်":"ned.1","go ahead eagles":"ned.1","ဂိုးအဟက်အီးဂဲလ်":"ned.1","az alkmaar":"ned.1","အဲဇက်အယ်လ်ခ်မား":"ned.1","rio ave":"por.1","ရီယိုအဲဗီ":"por.1","arouca":"por.1","အာရူကာ":"por.1","fc porto":"por.1","ပေါ်တို":"por.1","braga":"por.1","ဘရာဂါ":"por.1","alverca":"por.1","အဲလ်ဗာကာ":"por.1","maritimo":"por.1","မာရီတီမို":"por.1","vitória de guimaraes":"por.1","ဂီမာရေးရှ်":"por.1","benfica":"por.1","ဘန်ဖီကာ":"por.1","c.d. nacional":"por.1","နာစီယွန်နယ်":"por.1","moreirense":"por.1","မိုရေးရင်ဆီ":"por.1","estrela":"por.1","အက်စ်ထရီလာ":"por.1","casa pia":"por.1","ကာဆာပီယာ":"por.1","estoril":"por.1","အက်စ်တိုရီလ်":"por.1","académico de viseu":"por.1","ဗီဆူး":"por.1","gil vicente":"por.1","ဂီလ်ဗီဆင်တေး":"por.1","santa clara":"por.1","ဆန်တာကလာရာ":"por.1","fc famalicao":"por.1","ဖာမလီကောင်":"por.1","sporting cp":"por.1","စပေါ်တင်း":"por.1","lask linz":"uefa.champions","လင့်ဇ်":"uefa.champions","viking fk":"uefa.champions","ဗိုက်ကင်းအက်ဖ်ကေ":"uefa.champions","galatasaray":"uefa.champions","ဂါလာတာဆာရေး":"uefa.champions","shakhtar donetsk":"uefa.champions","ရှက်တာဒိုးနက်စ်":"uefa.champions","aek athens":"uefa.champions","အေအီးကေအေသင်":"uefa.champions","fenerbahce":"uefa.champions","ဖီနာဘာချီ":"uefa.champions","bodo/glimt":"uefa.champions","ဘိုဒိုဂလင့်မ်":"uefa.champions","sabah fk":"uefa.champions","ဆာဘာ့ခ်":"uefa.champions","slavia prague":"uefa.champions","ဆလာဗီယာပရက်":"uefa.champions","slovan bratislava":"uefa.champions","ဆလိုဗန်ဘရာတစ်စလာဗာ":"uefa.champions","club brugge":"uefa.champions","ကလပ်ဘရုဂေး":"uefa.champions","viktoria plzen":"uefa.europa","ပယ်လ်ဇင်":"uefa.europa","anderlecht":"uefa.europa","အန်ဒါလက်ချ်":"uefa.europa","jagiellonia bialystok":"uefa.europa","ဂျာဂီလိုနီယာ":"uefa.europa","levski sofia":"uefa.europa","လက်ဗ်စကီဆိုဖီယာ":"uefa.europa","ofi crete":"uefa.europa","အိုအက်ဖ်အိုင်ခရီးတ်":"uefa.europa","union st.-gilloise":"uefa.europa","ယူနီယံစိန့်ဂီလွိုင်":"uefa.europa","torreense":"uefa.europa","တိုရေးရင်ဆီ":"uefa.europa","celtic":"uefa.europa","ဆဲလ်တစ်":"uefa.europa","dinamo zagreb":"uefa.europa","ဒီနာမိုဇာဂရက်":"uefa.europa","sk sturm graz":"uefa.europa","စတုန်းဂရက်ဇ်":"uefa.europa","lech poznan":"uefa.europa","ပိုဇနန်":"uefa.europa","omonia nicosia":"uefa.europa","အိုမိုနီယာ":"uefa.europa","olympiacos":"uefa.europa","အိုလံပီယာကို့စ်":"uefa.europa","rb salzburg":"uefa.europa","ဆဲလ်ဇ်ဘတ်":"uefa.europa","lillestrom":"uefa.europa","လိလ်စထရုမ်း":"uefa.europa","sparta prague":"uefa.europa","စပါတာပရက်":"uefa.europa","ferencvaros":"uefa.europa","ဖီရန်စဗာရို့စ်":"uefa.europa","hapoel be'er":"uefa.europa","ဟာပိုရယ်ဘီယာရှီဗာ":"uefa.europa","besiktas":"uefa.europa","ဘီရှစ်တပ်စ်":"uefa.europa","ararat-armenia":"uefa.europa","အာရာရတ်-အာမေးနီးယား":"uefa.europa","nk celje":"uefa.europa","ဆဲလ်ယဲ":"uefa.europa","inter":"ita.1","milan":"ita.1","spurs":"eng.1","man city":"eng.1","man utd":"eng.1","man united":"eng.1","barca":"esp.1","atletico":"esp.1","psg":"fra.1","bvb":"ger.1","bayern":"ger.1","juve":"ita.1"};
Object.assign(TEAM_LEAGUE, { 'celtic':'sco.1','rangers':'sco.1','galatasaray':'tur.1','fenerbahce':'tur.1','besiktas':'tur.1','trabzonspor':'tur.1','club brugge':'bel.1','anderlecht':'bel.1','rb salzburg':'aut.1','sturm graz':'aut.1','olympiacos':'gre.1','panathinaikos':'gre.1','aek athens':'gre.1','fc copenhagen':'den.1','bodo/glimt':'nor.1','molde':'nor.1','malmo':'swe.1','slavia prague':'cze.1','sparta prague':'cze.1','inter miami':'usa.1','la galaxy':'usa.1','flamengo':'bra.1','palmeiras':'bra.1','boca juniors':'arg.1','river plate':'arg.1','club america':'mex.1','al-nassr':'ksa.1','al nassr':'ksa.1','al-hilal':'ksa.1','al hilal':'ksa.1','al-ittihad':'ksa.1','kawasaki frontale':'jpn.1','urawa red diamonds':'jpn.1','sydney fc':'aus.1','shanghai port':'chn.1','mumbai city':'ind.1' });
function leagueIdOfName(nm) { const l = LEAGUES.find((x) => x.name === nm); return l ? l.id : null; }
function leaguesOfText(txt) {
  const t = (txt || '').toLowerCase();
  const found = new Set();
  for (const name of Object.keys(TEAM_LEAGUE)) {
    let hit = false;
    if (/[a-z]/.test(name)) {
      const esc = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      hit = new RegExp('(?<![a-z0-9])' + esc + '(?![a-z0-9])').test(t);
    } else {
      hit = t.includes(name);
    }
    if (hit) found.add(TEAM_LEAGUE[name]);
  }
  return found;
}

const APP_VERSION = 142; // bump on every deploy

/* ---------- language: Burmese (default) / English UI chrome ---------- */
let LANG = 'my';
try { LANG = localStorage.getItem('kzz-lang') === 'en' ? 'en' : 'my'; } catch (e) {}
function tr(mm, en) { return LANG === 'en' ? en : mm; }
function contentField(item, mmKey, enKeys) {
  if (LANG === 'en') {
    for (const k of enKeys) { if (item && item[k]) return item[k]; }
  }
  return (item && item[mmKey]) || '';
}
function leagueLabel(l) { return LANG === 'en' ? l.name : l.mm; }
function teamLabel(rec, fallback) {
  if (LANG === 'en') return (rec && rec.en) || fallback || '';
  return (rec && rec.mm) || fallback || '';
}

function tabLabel(t) {
  const L = {
    live: ['🔴 တိုက်ရိုက်', '🔴 Live'], fixtures: ['📅 ပွဲစဉ်', '📅 Fixtures'],
    results: ['✅ ရလဒ်', '✅ Results'], standings: ['📊 အဆင့်', '📊 Table'],
    predictions: ['🔮 ခန့်မှန်းချက်', '🔮 Predictions'], news: ['📰 သတင်း', '📰 News'],
  };
  const v = L[t]; return v ? tr(v[0], v[1]) : t;
}

let state = { league: 'all', tab: 'today', timer: null, standView: 'table', tableMode: 'short', matchDay: 0, liveOnly: false };
const EVENT_LEAGUE = {};  // event id -> ESPN league slug (match detail works in 'all' mode)
let TEAMS_MM = {};                       // ESPN team id -> {en, abbr, mm}
let SQUADS = {};                           // ESPN team id -> {updated, team, players:[{n,pos,name,nat}]}
let TEAM_INFO = {};                        // ESPN team id -> {founded, stadium, city, trophies:[{t,c}]}
let TEAM_MM_BY_NAME = {};                // lowercase English name -> mm
const FAV_KEY = 'kzz_fav_team';
const FAVS_KEY = 'kzz_fav_teams';
let favTeamIds = [];
try {
  favTeamIds = JSON.parse(localStorage.getItem(FAVS_KEY) || '[]').map(String);
  const oldSingle = localStorage.getItem(FAV_KEY);
  if (oldSingle && !favTeamIds.includes(String(oldSingle))) favTeamIds.unshift(String(oldSingle));
} catch (e) { favTeamIds = []; }
let favTeamId = favTeamIds[0] || null;
function saveFavs() {
  favTeamId = favTeamIds[0] || null;
  try {
    localStorage.setItem(FAVS_KEY, JSON.stringify(favTeamIds));
    if (favTeamId) localStorage.setItem(FAV_KEY, favTeamId); else localStorage.removeItem(FAV_KEY);
  } catch (e) {}
}
function isFollowed(id) { return id != null && favTeamIds.includes(String(id)); }
function toggleFollow(id) {
  id = String(id);
  favTeamIds = isFollowed(id) ? favTeamIds.filter((x) => x !== id) : favTeamIds.concat([id]);
  saveFavs(); renderFavChips(); loadTab();
}
window.toggleFollow = toggleFollow;
function renderFavChips() {
  const wrap = document.getElementById('favChips');
  if (!wrap) { updateBellBtn(); return; }
  wrap.innerHTML = favTeamIds.map((id) => {
    const rec = TEAMS_MM[id];
    const nm = teamLabel(rec, id);
    return `<span class="fav-chip">⭐ ${esc(nm)}<button onclick="toggleFollow('${esc(id)}')" aria-label="${tr('ဖြုတ်မယ်', 'Remove')}">✕</button></span>`;
  }).join('');
  const clr = document.getElementById('favClear');
  if (clr) clr.style.display = favTeamIds.length ? '' : 'none';
  updateBellBtn();
}

function teamMm(t) {
  // t: {id, abbr, name, full}
  const rec = t && t.id && TEAMS_MM[t.id];
  if (LANG === 'en') return `<span class="nm-en-only">${esc((rec && rec.en) || (t && (t.name || t.full)) || '')}</span>`;
  if (rec && rec.mm) return `<span class="nm-mm">${esc(rec.mm)}</span> <span class="nm-en">${esc(rec.abbr || t.abbr || '')}</span>`;
  return `<span class="nm-en-only">${esc((t && (t.name || t.full)) || '')}</span>`;
}
function isFavMatch(m) {
  return !!(m && favTeamIds.length && (isFollowed(m.home.id) || isFollowed(m.away.id)));
}
function sortFavFirst(matches) {
  return matches.slice().sort((a, b) => (isFavMatch(b) ? 1 : 0) - (isFavMatch(a) ? 1 : 0));
}
function favDisplayName() {
  return favTeamIds.map((id) => teamLabel(TEAMS_MM[id], '')).filter(Boolean).join(' • ') || tr('အကြိုက်ဆုံးအသင်းများ', 'Followed teams');
}
function favSectionHtml(favMs, cardsHtml, emptyMsg) {
  if (!favTeamIds.length) return '';
  const fn = favDisplayName() || tr('မင်းအသင်း', 'Your team');
  if (favMs.length) return `<div class="date-group">⭐ ${esc(fn)}${tr(' ရဲ့ပွဲများ', ' matches')}</div>${cardsHtml}`;
  return `<div class="fav-empty">⭐ ${esc(fn)} — ${emptyMsg}</div>`;
}

const $ = (sel) => document.querySelector(sel);
const content = $('#content');

/* ---------- helpers ---------- */

function yangonParts(d) {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Yangon', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(d).reduce((a, x) => (a[x.type] = x.value, a), {});
  return p; // {year, month, day}
}
function yyyymmdd(d) {
  const p = yangonParts(d);
  return `${p.year}${p.month}${p.day}`;
}
function fmtDateTime(iso) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
}
function fmtDate(iso) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', weekday: 'long', day: 'numeric', month: 'long' }).format(d);
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
/* Perf 2026-12-21: ESPN crests are 500x500 (~36KB) but shown at 20-56px.
   Route through ESPN's combiner resizer: 64px crest = ~5KB, 61x fewer
   pixels to decode per row. Non-ESPN URLs pass through untouched. */
function crestUrl(u, w) {
  if (!u) return u;
  const m = String(u).match(/^https:\/\/a\.espncdn\.com(\/i\/(?:teamlogos|leaguelogos)\/[^?]+)$/);
  return m ? 'https://a.espncdn.com/combiner/i?img=' + m[1] + '&w=' + w + '&h=' + w : u;
}

const JSON_CACHE = new Map();
const JSON_INFLIGHT = new Map();
async function getJSON(url) {
  const ttl = url.includes('scoreboard') ? 15000 : url.includes('summary') ? 30000 : url.includes('standings') ? 600000 : 60000;
  const hit = JSON_CACHE.get(url);
  if (hit && Date.now() - hit.t < ttl) return hit.d;
  if (JSON_INFLIGHT.has(url)) return JSON_INFLIGHT.get(url);
  const run = (async () => {
    const r = await fetch(url);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    if (JSON_CACHE.size > 220) JSON_CACHE.delete(JSON_CACHE.keys().next().value);
    JSON_CACHE.set(url, { t: Date.now(), d });
    return d;
  })();
  JSON_INFLIGHT.set(url, run);
  try { return await run; } catch (e) {
    const stale = JSON_CACHE.get(url);
    if (stale) { showOfflineBanner(true); return stale.d; }
    throw e;
  } finally { JSON_INFLIGHT.delete(url); }
}

/* Offline mode: banner + cached data (SW caches shell/JSON/ESPN, see sw.js) */
function showOfflineBanner(force) {
  let b = document.getElementById('offlineBanner');
  if (!b) {
    b = document.createElement('div');
    b.id = 'offlineBanner';
    b.setAttribute('role', 'status');
    document.body.prepend(b);
  }
  b.textContent = '📴 ' + tr('အင်တာနက် မရှိပါ — သိမ်းထားတဲ့ နောက်ဆုံးဒေတာကို ပြနေပါတယ်', 'Offline — showing last saved data');
  b.style.display = (force || !navigator.onLine) ? '' : 'none';
}
function hideOfflineBanner() {
  const b = document.getElementById('offlineBanner');
  if (b) b.style.display = 'none';
}
window.addEventListener('offline', () => showOfflineBanner(true));
window.addEventListener('online', () => hideOfflineBanner());

function parseMatch(e) {
  const c = (e.competitions && e.competitions[0]) || {};
  const comps = c.competitors || [];
  const home = comps.find((x) => x.homeAway === 'home') || {};
  const away = comps.find((x) => x.homeAway === 'away') || {};
  const t = (x) => ({
    id: (x.team && x.team.id) || '',
    abbr: (x.team && x.team.abbreviation) || '',
    name: (x.team && (x.team.shortDisplayName || x.team.displayName)) || '',
    full: (x.team && x.team.displayName) || '',
    logo: (x.team && (x.team.logo || (x.team.logos && x.team.logos[0] && x.team.logos[0].href))) || '',
  });
  const st = e.status || {};
  const homeT = t(home), awayT = t(away);
  const goals = (c.details || [])
    .filter((dd) => dd && dd.scoringPlay)
    .map((dd) => {
      const tid = (dd.team && dd.team.id) || '';
      const ath = (dd.athletesInvolved && dd.athletesInvolved[0]) || {};
      const athTid = (ath.team && ath.team.id) || '';
      const isOG = !!dd.ownGoal;
      let side = tid === homeT.id ? 'home' : (tid === awayT.id ? 'away' : '');
      if (isOG) {
        // own goal: credit the opposing side of the player who scored it
        const conceder = athTid === homeT.id ? 'home' : (athTid === awayT.id ? 'away' : '');
        side = conceder === 'home' ? 'away' : (conceder === 'away' ? 'home' : side);
      }
      return {
        minute: (dd.clock && dd.clock.displayValue) || '',
        scorer: ath.displayName || '',
        homeAway: side,
        ownGoal: isOG,
        penalty: !!dd.penaltyKick,
      };
    });
  const reds = { home: 0, away: 0 };
  (c.details || []).forEach((dd) => {
    if (dd && dd.redCard) {
      const tid = (dd.team && dd.team.id) || '';
      if (tid === homeT.id) reds.home++;
      else if (tid === awayT.id) reds.away++;
    }
  });
  const htGoals = goals.filter((g) => { const mm2 = String(g.minute).match(/^(\d+)/); return mm2 && parseInt(mm2[1], 10) <= 45; });
  const ht = (st.type && st.type.state) !== 'pre' && goals.length
    ? { home: htGoals.filter((g) => g.homeAway === 'home').length, away: htGoals.filter((g) => g.homeAway === 'away').length }
    : null;
  return {
    reds: reds, ht: ht,
    note: c.altGameNote || '',
    aggNote: ((c.notes || []).map((n) => n && n.text).filter(Boolean).join(' ')) || '',
    homeRecord: ((home.records || [])[0] && home.records[0].summary) || '',
    awayRecord: ((away.records || [])[0] && away.records[0].summary) || '',
    shootout: (home.shootoutScore != null || away.shootoutScore != null)
      ? { home: home.shootoutScore, away: away.shootoutScore } : null,
    id: e.id,
    date: e.date,
    home: homeT, away: awayT,
    homeScore: home.score != null ? home.score : null,
    awayScore: away.score != null ? away.score : null,
    state: st.type ? st.type.state : 'pre',           // pre | in | post
    clock: st.displayClock || '',
    clockSec: (typeof st.clock === 'number' ? st.clock : 0),
    period: (typeof st.period === 'number' ? st.period : 0),
    statusName: (st.type && st.type.name) || '',
    detail: (st.type && st.type.shortDetail) || '',
    venue: (c.venue && c.venue.fullName) || '',
    goals: goals,
  };
}

function goalsHtml(m) {
  const hg = (m.goals || []).filter((g) => g.homeAway === 'home');
  const ag = (m.goals || []).filter((g) => g.homeAway === 'away');
  if (!hg.length && !ag.length) return '';
  const col = (gs, cls) => {
    const rows = gs.map((g) => {
      const tag = g.ownGoal ? ' (OG)' : (g.penalty ? ' (P)' : '');
      return `<div class="goal-row"><span class="goal-min">${esc(g.minute)}</span><span class="goal-name">⚽ ${esc(g.scorer)}${tag}</span></div>`;
    }).join('');
    return `<div class="goal-col ${cls}">${rows}</div>`;
  };
  return `<div class="goals"><div class="goals-title">${tr('ဂိုးသွင်းသူများ', 'Goalscorers')}</div><div class="goals-split">${col(hg, 'left')}${col(ag, 'right')}</div></div>`;
}

function fmtClock(totalSec, period) {
  totalSec = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(totalSec / 60);
  // Added time: 1st half beyond 45', 2nd half beyond 90'
  if (period === 1 && mins > 45) return `45+${mins - 45}'`;
  if (period === 2 && mins > 90) return `90+${mins - 90}'`;
  return `${mins}' ${String(totalSec % 60).padStart(2, '0')}"`;
}
function clockMode(m) {
  if (m.state !== 'in') return 'none';
  if (/HALFTIME/i.test(m.statusName || '') || (m.clock || '').toUpperCase() === 'HT') return 'static';
  return 'tick';
}
function tickClocks() {
  if (document.hidden) return;
  document.querySelectorAll('.match-clock[data-sec]').forEach((el) => {
    const base = parseFloat(el.dataset.sec) || 0;
    const t0 = parseFloat(el.dataset.t0) || Date.now();
    const secs = base + (Date.now() - t0) / 1000;
    const txt = el.classList.contains('fm-pill') ? Math.max(1, Math.floor(secs / 60)) + "'" : '⏱ ' + fmtClock(secs, parseInt(el.dataset.period || '0', 10) || 0);
    if (el._clockTxt !== txt) { el._clockTxt = txt; el.textContent = txt; }
  });
}
// Persistent per-match clock anchors: ESPN's clock is minute-precision, so
// re-anchoring on every render made the seconds restart from :00 each minute
// and on every tab re-entry. Keep the anchor in page memory and preserve the
// running seconds phase when ESPN's minute advances.
const clockAnchors = {};
const CLOCK_LS_KEY = 'kzzClockAnchors';
function saveAnchors() {
  try {
    const now = Date.now();
    Object.keys(clockAnchors).forEach((k) => { if (now - (clockAnchors[k].t0 || 0) > 12 * 3600 * 1000) delete clockAnchors[k]; });
    localStorage.setItem(CLOCK_LS_KEY, JSON.stringify(clockAnchors));
  } catch (e) {}
}
function koPhase(m) {
  // ESPN reports whole minutes only; estimate the seconds phase from kickoff.
  const ko = Date.parse(m.date || '');
  if (isNaN(ko)) return 0;
  const el = (Date.now() - ko) / 1000;
  return el > 0 ? Math.floor(el % 60) : 0;
}
function anchorClock(m) {
  const now = Date.now();
  const espn = (typeof m.clockSec === 'number' ? m.clockSec : 0);
  const period = m.period || 0;
  let a = clockAnchors[m.id];
  if (!a) {
    try {
      const stored = (JSON.parse(localStorage.getItem(CLOCK_LS_KEY) || '{}') || {})[m.id];
      if (stored && typeof stored.base === 'number') a = clockAnchors[m.id] = stored;
    } catch (e) {}
  }
  if (!a || a.period !== period) {
    const phase = (espn % 60 === 0) ? koPhase(m) : 0;
    a = clockAnchors[m.id] = { base: espn + phase, t0: now, period: period, lastEspn: espn };
    saveAnchors();
    return a;
  }
  const shown = a.base + (now - a.t0) / 1000;
  if (espn > a.lastEspn) {
    const phase = ((shown % 60) + 60) % 60;
    a.base = (espn % 60 === 0) ? espn + phase : espn;
    a.t0 = now;
    a.lastEspn = espn;
    saveAnchors();
  } else if (espn > 0 && Math.abs(shown - espn) > 180) {
    a.base = espn; a.t0 = now; a.lastEspn = espn;
    saveAnchors();
  }
  return a;
}
let clockTimer = null;
function armClockTicker(on) {
  if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  if (on) { tickClocks(); clockTimer = setInterval(tickClocks, 1000); }
}

/* ---------- FotMob-style matches (2026-12-21) ---------- */
function fmKickTime(iso) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso));
}
function fmPill(m) {
  if (m.state === 'in') {
    if (clockMode(m) === 'static') return '<span class="fm-pill fm-pill-ht">HT</span>';
    const a = anchorClock(m);
    const mins = Math.max(1, Math.floor((a.base + (Date.now() - a.t0) / 1000) / 60));
    return `<span class="fm-pill fm-pill-live match-clock" data-sec="${a.base}" data-period="${m.period || 0}" data-t0="${a.t0}">${mins}'</span>`;
  }
  if (m.state === 'post') return `<span class="fm-pill fm-pill-ft">${esc((m.detail || 'FT').replace(/[^A-Za-z ]/g, '').trim() || 'FT')}</span>`;
  return '<span class="fm-pill fm-pill-none"></span>';
}
const PREV_SCORES = {};
function fmRow(m) {
  const scoreKey = m.homeScore + '-' + m.awayScore;
  const goalFlash = m.state === 'in' && PREV_SCORES[m.id] && PREV_SCORES[m.id] !== scoreKey;
  if (m.state === 'in' || m.state === 'post') PREV_SCORES[m.id] = scoreKey;
  const isLive = m.state === 'in';
  const hs = Number(m.homeScore); const as = Number(m.awayScore);
  const hasScore = m.homeScore != null && m.awayScore != null && !Number.isNaN(hs) && !Number.isNaN(as) && m.state !== 'pre';
  const homeCls = hasScore && hs > as ? ' fm-win' : hasScore && hs < as ? ' fm-lose' : '';
  const awayCls = hasScore && as > hs ? ' fm-win' : hasScore && as < hs ? ' fm-lose' : '';
  const htTxt = hasScore && m.ht && m.state === 'post' ? `<small class="fm-ht">HT ${m.ht.home}-${m.ht.away}</small>` : '';
  const pensTxt = hasScore && m.shootout ? `<small class="fm-ht">${tr('ပင်နယ်တီ', 'Pens')} ${esc(m.shootout.home)}-${esc(m.shootout.away)}</small>` : '';
  const center = hasScore
    ? `<span class="fm-center"><span class="fm-score${isLive ? ' fm-score-live' : ''}">${esc(m.homeScore)} - ${esc(m.awayScore)}</span>${htTxt}${pensTxt}</span>`
    : `<span class="fm-ko">${esc(fmKickTime(m.date))}</span>`;
  const redIcon = (n) => n ? `<span class="fm-redcard" title="${tr('အနီကတ်', 'Red card')}"></span>`.repeat(Math.min(n, 3)) : '';
  const logo = (tm) => tm.logo ? `<img class="fm-crest fm-crest-tap" width="20" height="20" src="${esc(crestUrl(tm.logo, 64))}" alt="" loading="lazy" decoding="async" ${tm.id ? `onclick="event.stopPropagation();openTeamDetail('${esc(tm.id)}')"` : ''} onerror="this.style.visibility='hidden'">` : '<span class="fm-crest"></span>';
  const star = (tm) => isFollowed(tm.id) ? '<span class="fav-star">⭐</span>' : '';
  return `<div class="fm-row${goalFlash ? ' fm-goal-flash' : ''}${isLive ? ' fm-row-live' : ''}${isFavMatch(m) ? ' fm-row-fav' : ''}" onclick="openMatchDetail('${esc(m.id)}')">
    ${fmPill(m)}
    <span class="fm-team fm-home${homeCls}">${star(m.home)}${teamMm(m.home)}${redIcon(m.reds && m.reds.home)}</span>
    ${logo(m.home)}
    ${center}
    ${logo(m.away)}
    <span class="fm-team fm-away${awayCls}">${redIcon(m.reds && m.reds.away)}${teamMm(m.away)}${star(m.away)}</span>
  </div>`;
}
function fmLeagueCards(matches) {
  const groups = new Map();
  matches.forEach((m) => {
    const lg = EVENT_LEAGUE[m.id] || (state.league !== 'all' ? state.league : 'other');
    if (!groups.has(lg)) groups.set(lg, []);
    groups.get(lg).push(m);
  });
  const order = LEAGUES.map((l) => l.id).concat(['other']);
  let html = '';
  order.forEach((lg) => {
    const ms = groups.get(lg);
    if (!ms || !ms.length) return;
    const meta = LEAGUES.find((l) => l.id === lg);
    const title = meta ? `${meta.icon} ${esc(LANG === 'en' ? meta.country : meta.countryMm)}` : tr('⚽ ပွဲများ', '⚽ Matches');
    const sub = meta ? esc(LANG === 'en' ? meta.name : meta.mm.replace(new RegExp('^' + meta.countryMm + '\\s*'), '')) : '';
    ms.sort((a, b) => (a.state === 'in' ? 0 : a.state === 'pre' ? 1 : 2) - (b.state === 'in' ? 0 : b.state === 'pre' ? 1 : 2) || new Date(a.date) - new Date(b.date));
    html += `<section class="fm-card">
      <div class="fm-card-head">
        <button class="fm-card-title-btn" ${meta ? `onclick="openLeagueTable('${lg}')"` : ''}><span class="fm-card-title">${title}</span><span class="fm-card-sub">${sub}</span></button>
        <button class="fm-chev" aria-label="${tr('ခေါက်ရန်', 'Collapse')}" onclick="this.closest('.fm-card').classList.toggle('fm-collapsed')">▾</button>
      </div>
      <div class="fm-rows">${ms.map(fmRow).join('')}</div>
    </section>`;
  });
  return html;
}
function fmDateStripHtml() {
  const labels = { '-2': null, '-1': tr('မနေ့', 'Yesterday'), '0': tr('ဒီနေ့', 'Today'), '1': tr('မနက်ဖြန်', 'Tomorrow'), '2': null, '3': null };
  let items = '';
  for (let off = -15; off <= 15; off++) {
    const d = new Date(Date.now() + off * 86400000);
    const p = yangonParts(d);
    const wd = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', weekday: 'short' }).format(d);
    const mon = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', month: 'short' }).format(d);
    const label = labels[String(off)] || `${wd} ${Number(p.day)}`;
    const sub = labels[String(off)] ? `${mon} ${Number(p.day)}` : mon;
    items += `<button class="fm-date${state.matchDay === off && !state.liveOnly ? ' active' : ''}" onclick="fmPickDay(${off})"><span class="fm-date-label">${esc(label)}</span><span class="fm-date-sub">${esc(sub)}</span></button>`;
  }
  return `<div class="fm-datestrip">${items}</div>`;
}
function fmPickDay(off) {
  state.matchDay = off; state.liveOnly = false; state.tab = 'today';
  try { location.hash = 'today'; } catch (e) {}
  buildTabs();
  requestAnimationFrame(() => loadTab());
}
window.fmPickDay = fmPickDay;
function fmToggleLive() {
  state.liveOnly = !state.liveOnly;
  if (state.liveOnly) { state.matchDay = 0; state.tab = 'live'; }
  else state.tab = 'today';
  try { location.hash = state.tab; } catch (e) {}
  buildTabs();
  requestAnimationFrame(() => loadTab());
}
window.fmToggleLive = fmToggleLive;

/* Swipe on the match list body changes day (Zaw 2026-12-21):
   swipe left = next day (tomorrow), swipe right = previous day (yesterday). Attached to #content
   only, so league chips and the date strip keep their own horizontal
   scroll. Vertical scroll and inner horizontal scrollers are untouched. */
(function installMatchDaySwipe() {
  if (window.__kzzDaySwipe) return;
  window.__kzzDaySwipe = true;
  const content = document.getElementById('content');
  if (!content) return;
  let st = null;
  let suppressClickUntil = 0;
  function inHScroller(target) {
    let el = target;
    while (el && el !== content) {
      if (el.scrollWidth > el.clientWidth + 4) {
        const ox = getComputedStyle(el).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
      }
      el = el.parentElement;
    }
    return false;
  }
  content.addEventListener('touchstart', (e) => {
    st = null;
    if (e.touches.length !== 1) return;
    if (!['live', 'today', 'fixtures', 'results'].includes(state.tab)) return;
    if (typeof searchActive !== 'undefined' && searchActive) return;
    const bd = document.getElementById('modalBackdrop');
    if (bd && bd.style.display !== 'none') return;
    const t = e.touches[0];
    if (t.clientX < 20 || t.clientX > window.innerWidth - 20) return;
    if (!e.target.closest) return;
    if (e.target.closest('input, textarea, select, iframe, video')) return;
    if (inHScroller(e.target)) return;
    st = { x: t.clientX, y: t.clientY, time: Date.now(), lock: '' };
  }, { passive: true });
  content.addEventListener('touchmove', (e) => {
    if (!st || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - st.x;
    const dy = e.touches[0].clientY - st.y;
    if (!st.lock) {
      if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { st = null; return; }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.3) st.lock = 'h';
      else return;
    }
    if (st.lock === 'h') {
      e.preventDefault();
      const shift = Math.max(-90, Math.min(90, dx * 0.55));
      content.style.transition = 'none';
      content.style.transform = 'translateX(' + shift + 'px)';
    }
  }, { passive: false });
  content.addEventListener('touchend', (e) => {
    if (!st) return;
    const cur = st;
    st = null;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - cur.x;
    const dy = t.clientY - cur.y;
    const dt = Date.now() - cur.time;
    content.style.transition = 'transform .16s ease-out';
    content.style.transform = '';
    if (dt > 700) return;
    const flick = Math.abs(dx) > 24 && dt < 260;
    if ((Math.abs(dx) < 40 && !flick) || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    const next = state.matchDay + (dx < 0 ? 1 : -1);
    if (next < -15 || next > 15) return;
    fmPickDay(next);
    suppressClickUntil = Date.now() + 400;
    content.classList.remove('kzz-swipe-in-left', 'kzz-swipe-in-right');
    void content.offsetWidth;
    content.classList.add(dx < 0 ? 'kzz-swipe-in-left' : 'kzz-swipe-in-right');
  }, { passive: true });
  content.addEventListener('touchcancel', () => { st = null; content.style.transition = 'transform .16s ease-out'; content.style.transform = ''; }, { passive: true });
  content.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); }
  }, true);
})();
/* All-leagues match list: every league fetched (core first), rendered
   progressively as boards return, cached 5 min per league+date.
   Auto-refresh only re-fetches leagues with a live match (or expired cache). */
const BOARD_CACHE = new Map();
const BOARD_INFLIGHT = new Map();
/* Persist boards (slim events) so far dates open instantly next time too. */
function slimEvent(e) {
  const c = (e.competitions && e.competitions[0]) || {};
  return { id: e.id, date: e.date, status: e.status, competitions: [{
    altGameNote: c.altGameNote, notes: c.notes,
    competitors: (c.competitors || []).map((x) => ({ homeAway: x.homeAway, score: x.score,
      shootoutScore: x.shootoutScore, records: x.records,
      team: x.team ? { id: x.team.id, abbreviation: x.team.abbreviation,
        shortDisplayName: x.team.shortDisplayName, displayName: x.team.displayName,
        logo: x.team.logo, logos: x.team.logos } : null })),
    details: (c.details || []).filter((d) => d && (d.scoringPlay || d.redCard)).map((d) => ({
      scoringPlay: d.scoringPlay, redCard: d.redCard, ownGoal: d.ownGoal, penaltyKick: d.penaltyKick,
      clock: d.clock, team: d.team ? { id: d.team.id } : null,
      athletesInvolved: (d.athletesInvolved || []).slice(0, 1).map((a) => ({
        displayName: a.displayName, team: a.team ? { id: a.team.id } : null })) }))
  }] };
}
let boardSaveTimer = 0;
function persistBoards() {
  clearTimeout(boardSaveTimer);
  boardSaveTimer = setTimeout(() => {
    try {
      const cutoff = yyyymmdd(new Date(Date.now() - 3 * 86400000));
      const limit = yyyymmdd(new Date(Date.now() + 3 * 86400000));
      const out = {};
      BOARD_CACHE.forEach((v, k) => {
        const ds = k.split('|')[1];
        if (ds >= cutoff && ds <= limit) out[k] = { t: v.t, live: !!v.live, events: (v.events || []).map(slimEvent) };
      });
      localStorage.setItem('kzz-boards-v1', JSON.stringify(out));
    } catch (e) { try { localStorage.removeItem('kzz-boards-v1'); } catch (e2) {} }
  }, 3000);
}
try {
  const savedBoards = JSON.parse(localStorage.getItem('kzz-boards-v1') || '{}');
  Object.keys(savedBoards).forEach((k) => {
    const v = savedBoards[k];
    if (v && Array.isArray(v.events)) {
      BOARD_CACHE.set(k, v);
      v.events.forEach((e) => { EVENT_LEAGUE[e.id] = k.split('|')[0]; });
    }
  });
} catch (e) {}
function boardTTL(ds) {
  const today = yyyymmdd(new Date());
  const tomorrow = yyyymmdd(new Date(Date.now() + 86400000));
  if (ds < today) return 6 * 3600000;
  if (ds > tomorrow) return 30 * 60000;
  return 300000;
}
let matchRenderGen = 0;
async function fetchLeagueBoard(league, ds, force) {
  const key = league.id + '|' + ds;
  const hit = BOARD_CACHE.get(key);
  if (hit && !force && Date.now() - hit.t < boardTTL(ds)) return hit;
  if (BOARD_INFLIGHT.has(key)) return BOARD_INFLIGHT.get(key);
  const run = (async () => {
  try {
    const r = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${league.id}/scoreboard?dates=${ds}`);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    const events = (d && d.events) || [];
    events.forEach((e) => { EVENT_LEAGUE[e.id] = league.id; });
    const entry = { t: Date.now(), events, live: events.some((e) => e.status && e.status.type && e.status.type.state === 'in') };
    BOARD_CACHE.set(key, entry);
    persistBoards();
    return entry;
  } catch (e) {
    return hit || { t: 0, events: [], live: false, failed: true };
  }
  })();
  BOARD_INFLIGHT.set(key, run);
  try { return await run; } finally { BOARD_INFLIGHT.delete(key); }
}
/* Preload neighbouring days in the background so swiping shows matches
   instantly from cache — no loading banner, no faded list (Zaw 2026-12-21). */
const PRELOADED_DAYS = new Map();
let preloadQueue = [];
let preloadRunning = false;
function preloadAdjacentDays(off) {
  /* Perf 2026-12-21: was +-7 days x 2 dates x 33 leagues = up to 924
     background requests fighting the visible list. Adjacent days only;
     each day view preloads its own neighbours, so swiping still chains. */
  if (document.hidden) return;
  const conn = navigator.connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;
  const order = [off - 1, off + 1, off - 2, off + 2];
  order.forEach((o) => {
    if (o < -15 || o > 15) return;
    const last = PRELOADED_DAYS.get(o) || 0;
    if (Date.now() - last < 1500000) return;
    if (!preloadQueue.includes(o)) preloadQueue.push(o);
  });
  if (preloadRunning) return;
  preloadRunning = true;
  const step = async () => {
    while (preloadQueue.length) {
      const o = preloadQueue.shift();
      PRELOADED_DAYS.set(o, Date.now());
      const target = new Date(Date.now() + o * 86400000);
      const keys = [yyyymmdd(target), yyyymmdd(new Date(target.getTime() - 86400000))];
      const jobs = [];
      LEAGUES.forEach((league) => keys.forEach((ds) => jobs.push({ league, ds })));
      let idx = 0;
      const worker = async () => {
        while (idx < jobs.length) {
          const job = jobs[idx++];
          await fetchLeagueBoard(job.league, job.ds, false);
        }
      };
      await Promise.all(Array.from({ length: 3 }, () => worker())).catch(() => {});
      await new Promise((r) => setTimeout(r, 900));
    }
    preloadRunning = false;
  };
  const start = () => { step().catch(() => { preloadRunning = false; }); };
  if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 800);
}
async function renderMatches() {
  const gen = ++matchRenderGen;
  const off = state.matchDay || 0;
  const target = new Date(Date.now() + off * 86400000);
  const dayKey = yyyymmdd(target);
  const prevKey = yyyymmdd(new Date(target.getTime() - 86400000));
  const yangonHour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', hour: '2-digit', hour12: false }).format(new Date()));
  const dayList = (state.liveOnly && yangonHour >= 6) ? [dayKey] : [dayKey, prevKey];
  const leagues = state.league === 'all' ? LEAGUES : LEAGUES.filter((l) => l.id === state.league);
  const ymdKey = (iso) => { const p = yangonParts(new Date(iso)); return `${p.year}${p.month}${p.day}`; };
  const boards = new Map();
  leagues.forEach((league) => dayList.forEach((ds) => {
    const hit = BOARD_CACHE.get(league.id + '|' + ds);
    if (hit) boards.set(league.id + '|' + ds, hit);
  }));
  let doneCount = 0;
  const totalJobs = leagues.length * dayList.length;
  const paint = (finished) => {
    if (gen !== matchRenderGen) return;
    const seen = new Set(); const all = [];
    boards.forEach((entry) => (entry.events || []).forEach((e) => {
      const m = parseMatch(e);
      if (!seen.has(m.id)) { seen.add(m.id); all.push(m); }
    }));
    let matches = all.filter((m) => ymdKey(m.date) === dayKey);
    if (state.liveOnly) matches = all.filter((m) => m.state === 'in');
    checkFavGoals(matches.filter((m) => m.state === 'in'));
    const favMs = matches.filter(isFavMatch);
    let html = '';
    if (!finished && !matches.length) {
      html += '<div class="fm-top-spin" aria-label="loading"><span class="fm-spin"></span></div>';
    }
    if (favMs.length) {
      html += `<section class="fm-card fm-card-fav"><div class="fm-card-head fm-head-static"><span class="fm-card-title">⭐ ${esc(favDisplayName() || tr('အကြိုက်ဆုံး', 'Following'))}</span></div><div class="fm-rows">${favMs.map(fmRow).join('')}</div></section>`;
    }
    if (!matches.length) {
      if (finished) {
        html += `<div class="fm-empty">${state.liveOnly ? tr('ယခု တိုက်ရိုက်ကစားနေတဲ့ပွဲ မရှိသေးပါ။', 'No live matches right now.') : tr('ဒီနေ့အတွက် ပွဲစဉ် မတွေ့ပါ။', 'No matches for this day.')}<br><span>${tr('ရက်စွဲ ပြောင်းပြီး ကြည့်နိုင်ပါတယ်။', 'Try another date.')}</span></div>`;
      }
    } else {
      html += fmLeagueCards(matches);
    }
    const collapsed = new Set();
    content.querySelectorAll('.fm-card.fm-collapsed .fm-card-title-btn').forEach((b) => {
      const m2 = (b.getAttribute('onclick') || '').match(/openLeagueTable\('([^']+)'\)/);
      if (m2) collapsed.add(m2[1]);
    });
    if (content._lastHtml === html && content.querySelector('.fm-card, .fm-empty')) { if (finished) stamp(); return; }
    content._lastHtml = html;
    content.innerHTML = html;
    if (collapsed.size) {
      content.querySelectorAll('.fm-card .fm-card-title-btn').forEach((b) => {
        const m2 = (b.getAttribute('onclick') || '').match(/openLeagueTable\('([^']+)'\)/);
        if (m2 && collapsed.has(m2[1])) b.closest('.fm-card').classList.add('fm-collapsed');
      });
    }
    if (finished) stamp();
  };
  let paintQueued = false;
  let lastPaint = 0;
  const queuePaint = (finished) => {
    if (finished) { paint(true); return; }
    if (paintQueued) return;
    paintQueued = true;
    const wait = Math.max(0, 350 - (Date.now() - lastPaint));
    setTimeout(() => requestAnimationFrame(() => {
      paintQueued = false; lastPaint = Date.now();
      if (doneCount < totalJobs) paint(false);
    }), wait);
  };
  const jobs = [];
  leagues.forEach((league) => dayList.forEach((ds) => jobs.push({ league, ds })));
  let idx = 0;
  const worker = async () => {
    while (idx < jobs.length) {
      const job = jobs[idx++];
      const key = job.league.id + '|' + job.ds;
      const hit = BOARD_CACHE.get(key);
      const fresh = hit && Date.now() - hit.t < boardTTL(job.ds);
      const force = !!(hit && hit.live);
      const entry = await fetchLeagueBoard(job.league, job.ds, force && fresh);
      if (gen !== matchRenderGen) return;
      boards.set(key, entry);
      doneCount++;
      queuePaint(doneCount >= totalJobs);
    }
  };
  paint(false);
  await Promise.all(Array.from({ length: Math.min(10, jobs.length) }, () => worker()));
  if (gen === matchRenderGen) { paint(true); preloadAdjacentDays(off); prefetchTabData(); }
}
function matchCard(m) { return fmRow(m); }
let tabDataPrefetched = false;
function prefetchTabData() {
  if (tabDataPrefetched || document.hidden) return;
  const conn = navigator.connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;
  tabDataPrefetched = true;
  const run = () => { ['news.json', 'transfers.json', 'predictions.json', 'scorers.json'].forEach((u) => { fetch(u).catch(() => {}); }); };
  if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 6000 });
  else setTimeout(run, 2500);
}

function showLoading(msg) {
  content.innerHTML = '<div class="fm-skel" aria-label="loading">' + '<div class="fm-skel-card"><div class="fm-skel-line w40"></div><div class="fm-skel-line"></div><div class="fm-skel-line"></div><div class="fm-skel-line"></div></div>'.repeat(2) + '</div>';
}
function showError(msg) {
  content.innerHTML = `<div class="error">${esc(msg || tr('ဒေတာဆွဲမရသေးပါ။', 'Could not load data.'))}<br><button onclick="loadTab()">🔄 ${tr('ပြန်ကြိုးစားမယ်', 'Retry')}</button></div>`;
}

// Fetch scoreboard: if state.league is 'all', fetch all leagues and merge events
async function fetchScoreboard(dates) {
  if (state.league !== 'all') {
    const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${state.league}/scoreboard` + (dates ? `?dates=${dates}` : '');
    return getJSON(url);
  }
  const results = await Promise.all(LEAGUES.map(l =>
    getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${l.id}/scoreboard` + (dates ? `?dates=${dates}` : '')).catch(() => null)
  ));
  const events = [];
  results.forEach((r, i) => { if (r && r.events) r.events.forEach(e => { EVENT_LEAGUE[e.id] = LEAGUES[i].id; events.push(e); }); });
  return { events };
}
function leagueName() {
  if (state.league === 'all') return tr('🌍 အားလုံး', '🌍 All');
  const l = LEAGUES.find((x) => x.id === state.league);
  return l ? `${l.icon} ${leagueLabel(l)}` : '';
}
function stamp() {
  const ua = $('#updatedAt'); if (!ua) return; ua.textContent = tr('နောက်ဆုံးအပ်ဒိတ်: ', 'Last updated: ') + new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
}

/* ---------- tabs ---------- */

async function renderLive() { return renderMatches(); }
async function renderFixtures() { return renderMatches(); }
async function renderResults() { return renderMatches(); }
async function renderLineups() {
  const now = Date.now();
  const days = [yyyymmdd(new Date(now)), yyyymmdd(new Date(now + 86400000))];
  const boards = await Promise.all(days.map((ds) => fetchScoreboard(ds).catch(() => null)));
  const seen = new Set();
  const matches = [];
  boards.forEach((b) => (b && b.events || []).forEach((e) => {
    const m = parseMatch(e);
    if (seen.has(m.id)) return;
    const kick = new Date(m.date).getTime();
    if ((m.state === 'pre' && kick - now <= 6 * 3600 * 1000 && kick >= now - 3600 * 1000) || m.state === 'in') {
      seen.add(m.id); matches.push(m);
    }
  }));
  matches.sort((a, b) => new Date(a.date) - new Date(b.date));
  if (!matches.length) {
    content.innerHTML = `<h2 class="section-title">${leagueName()} — ${tr('လူစာရင်း', 'Lineups')}</h2>
  <div class="empty">${tr('နောက် ၆ နာရီအတွင်း ပွဲမရှိပါ။<br>လူစာရင်းများကို ပွဲမစမီ ၁ နာရီအလိုတွင် ထုတ်ပြန်ပါသည်။', 'No matches in the next 6 hours.<br>Lineups are announced about 1 hour before kickoff.')}</div>`;
    stamp();
    return;
  }
  const limited = matches.slice(0, 12);
  content.innerHTML = `<h2 class="section-title">${leagueName()} — ${tr('ပွဲထွက်လူစာရင်း', 'Starting lineups')}</h2>
  <div class="empty">${tr('လူစာရင်းများကို ပွဲမစမီ ၁ နာရီအလိုတွင် ထုတ်ပြန်ပါသည်။', 'Lineups are announced about 1 hour before kickoff.')}</div>
    ${limited.map((m) => `<div class="lineup-match" id="lu-${esc(m.id)}">
      <div class="lineup-match-head"><b>${teamMm(m.home)} vs ${teamMm(m.away)}</b><span>${esc(fmtDateTime(m.date))}</span></div>
      <div class="loading">${tr('လူစာရင်း ဆွဲနေသည်…', 'Loading lineups…')}</div>
    </div>`).join('')}`;
  stamp();
  await Promise.all(limited.map(async (m) => {
    const el = document.getElementById('lu-' + m.id);
    if (!el) return;
    try {
      const d = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/summary?event=${encodeURIComponent(m.id)}`);
      const rosters = d.rosters || [];
      if (!rosters.length) {
        el.querySelector('.loading').outerHTML = '<div class="empty">' + tr('လူစာရင်း မထွက်သေးပါ။', 'Lineup not out yet.') + '</div>';
        return;
      }
      const cols = rosters.map((r) => {
        const t = r.team || {};
        const rec = t.id && TEAMS_MM[t.id];
        const tnm = teamLabel(rec, t.shortDisplayName || t.displayName || '');
        const starters = (r.roster || []).filter((p) => p.starter);
        const subs = (r.roster || []).filter((p) => !p.starter);
        const pRow = (p) => {
          const a = p.athlete || {};
          const pos = p.position ? ` <span class="pos">${esc(p.position.abbreviation || '')}</span>` : '';
          return `<div class="lu-row"><span class="lu-j">${esc(p.jersey != null ? p.jersey : '')}</span><span>${esc(a.displayName || a.shortName || '')}</span>${pos}</div>`;
        };
        return `<div class="lu-team"><div class="lu-title">${esc(tnm)}${r.formation ? ` <span class="form">(${esc(r.formation)})</span>` : ''}</div>
          <div class="lu-sec">${tr('ပွဲထွက်လူစာရင်း', 'Starting XI')}</div>${starters.map(pRow).join('') || '<div class="empty">—</div>'}
          ${subs.length ? `<div class="lu-sec">${tr('အရံခုံ', 'Bench')}</div>${subs.map(pRow).join('')}` : ''}</div>`;
      }).join('');
      el.querySelector('.loading').outerHTML = `<div class="lu-cols">${cols}</div>`;
    } catch (e) {
      const ld = el.querySelector('.loading');
      if (ld) ld.outerHTML = '<div class="empty">' + tr('လူစာရင်း ဆွဲမရပါ။', 'Could not load lineup.') + '</div>';
    }
  }));
}


/* ---------- standings zones (ESPN note data, verified 2026-12-21) ---------- */
const ZONE_DEFS = {
  'Champions League': ['#22c55e', 'ချန်ပီယံလိဂ်', 'Champions League'],
  'Champions League qualifying': ['#4ade80', 'ချန်ပီယံလိဂ် ခြေစစ်ပွဲ', 'Champions League qualifying'],
  'Europa League': ['#2563eb', 'ယူရိုပါလိဂ်', 'Europa League'],
  'Europa League qualifying': ['#60a5fa', 'ယူရိုပါလိဂ် ခြေစစ်ပွဲ', 'Europa League qualifying'],
  'Conference League qualifying': ['#14b8a6', 'ကွန်ဖရင့်လိဂ် ခြေစစ်ပွဲ', 'Conference League qualifying'],
  'Relegation': ['#ef4444', 'တန်းဆင်း', 'Relegation'],
  'Relegated': ['#ef4444', 'တန်းဆင်း', 'Relegation'],
  'Relegation playoff': ['#f87171', 'တန်းဆင်း playoff', 'Relegation playoff'],
  'Relegation playoffs': ['#f87171', 'တန်းဆင်း playoff', 'Relegation playoff'],
  'Qualifies for round of 16': ['#22c55e', '၁၆ သင်းအဆင့် တိုက်ရိုက်', 'Round of 16'],
  'Knockout phase playoffs - seeded': ['#2563eb', 'Knockout playoff (seeded)', 'Knockout playoffs (seeded)'],
  'Knockout phase playoffs - unseeded': ['#60a5fa', 'Knockout playoff (unseeded)', 'Knockout playoffs (unseeded)'],
  'Eliminated': ['#ef4444', 'ထွက်ရ', 'Eliminated'],
};
function zoneFromDesc(desc) {
  const d = ZONE_DEFS[desc];
  if (!d) return null;
  return { key: desc, color: d[0], label: tr(d[1], d[2]) };
}
function zoneOfEntry(en) {
  const desc = en && en.note && en.note.description;
  return desc ? zoneFromDesc(desc) : null;
}
/* Rank fallback for match-detail tables (summary API carries no note).
   Ranges mirror ESPN standings notes checked 2026-12-21. */
const ZONE_RANGES = {
  'eng.1': [['2025/26','Arsenal','Manchester City'],[1,4,'Champions League'],[5,5,'Europa League'],[18,20,'Relegation']],
  'esp.1': [['2025/26','Barcelona','Real Madrid'],[1,5,'Champions League'],[6,6,'Europa League'],[7,7,'Conference League qualifying'],[18,20,'Relegation']],
  'ita.1': [['2025/26','Internazionale','Napoli'],[1,4,'Champions League'],[5,6,'Europa League'],[7,7,'Conference League qualifying'],[18,20,'Relegation']],
  'ger.1': [['2025/26','Bayern Munich','Borussia Dortmund'],[1,4,'Champions League'],[5,6,'Europa League'],[7,7,'Conference League qualifying'],[16,16,'Relegation playoff'],[17,18,'Relegation']],
  'fra.1': [['2025/26','Paris Saint-Germain','Lens'],[1,3,'Champions League'],[4,4,'Champions League qualifying'],[5,6,'Europa League'],[7,7,'Conference League qualifying'],[16,16,'Relegation playoff'],[17,18,'Relegation']],
  'ned.1': [['2025/26','PSV Eindhoven','Feyenoord'],[1,2,'Champions League'],[3,3,'Champions League qualifying'],[4,4,'Europa League qualifying'],[5,5,'Conference League qualifying'],[16,16,'Relegation playoff'],[17,18,'Relegation']],
  'por.1': [['2025/26','FC Porto','Sporting CP'],[1,1,'Champions League'],[2,2,'Champions League qualifying'],[3,3,'Europa League qualifying'],[4,4,'Conference League qualifying'],[16,16,'Relegation playoff'],[17,18,'Relegation']],
  'uefa.champions': [['2025/26','Paris Saint-Germain','Arsenal'],[1,8,'Qualifies for round of 16'],[9,16,'Knockout phase playoffs - seeded'],[17,24,'Knockout phase playoffs - unseeded'],[25,36,'Eliminated']],
  'uefa.europa': [['2025/26','Aston Villa','SC Freiburg'],[1,8,'Qualifies for round of 16'],[9,16,'Knockout phase playoffs - seeded'],[17,24,'Knockout phase playoffs - unseeded'],[25,36,'Eliminated']],
};
function zoneOfRank(leagueId, rank) {
  const ranges = ZONE_RANGES[leagueId] || [];
  const hit = ranges.find((r) => rank >= r[0] && rank <= r[1]);
  return hit ? zoneFromDesc(hit[2]) : null;
}
function zoneLegendHtml(zones) {
  const seen = [];
  zones.forEach((z) => { if (z && !seen.some((x) => x.key === z.key)) seen.push(z); });
  if (!seen.length) return '';
  return `<div class="zone-legend">${seen.map((z) =>
    `<div class="zone-legend-row"><span class="zone-dot" style="background:${z.color}"></span>${esc(z.label)}</div>`).join('')}</div>`;
}
function zoneRowAttrs(zone, extraClass) {
  const cls = [extraClass || '', zone ? 'zone-row' : ''].filter(Boolean).join(' ');
  return `${cls ? ` class="${cls}"` : ''}${zone ? ` style="--zone:${zone.color}"` : ''}`;
}

/* ---------- FotMob parity: form dots, table modes, team fixtures (2026-12-21) ---------- */
function formDotsHtml(results) {
  if (!results || !results.length) return '';
  const cls = { W: 'fd-w', D: 'fd-d', L: 'fd-l' };
  return `<span class="form-dots">${results.map((r) => `<span class="fd ${cls[r] || 'fd-d'}" title="${r}">${r}</span>`).join('')}</span>`;
}
const TEAM_FORM_CACHE = {};
const TEAM_SCHEDULE_CACHE = {};
async function fetchTeamSchedule(leagueId, tid) {
  const key = leagueId + '|' + tid;
  if (TEAM_SCHEDULE_CACHE[key]) return TEAM_SCHEDULE_CACHE[key];
  const d = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${leagueId}/teams/${tid}/schedule`);
  TEAM_SCHEDULE_CACHE[key] = d.events || [];
  return TEAM_SCHEDULE_CACHE[key];
}
function teamSplit(events, tid, side) {
  const r = { p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, cs: 0, fts: 0 };
  (events || []).forEach((e) => {
    const c = e.competitions && e.competitions[0];
    if (!c || !c.status || !c.status.type || c.status.type.state !== 'post') return;
    const cs = c.competitors || [];
    const me = cs.find((x) => String(x.team && x.team.id) === String(tid));
    const op = cs.find((x) => String(x.team && x.team.id) !== String(tid));
    if (!me || !op) return;
    if (side && me.homeAway !== side) return;
    const ms = me.score && me.score.displayValue != null ? Number(me.score.displayValue) : NaN;
    const os = op.score && op.score.displayValue != null ? Number(op.score.displayValue) : NaN;
    if (Number.isNaN(ms) || Number.isNaN(os)) return;
    r.p += 1; r.gf += ms; r.ga += os;
    if (ms > os) r.w += 1; else if (ms < os) r.l += 1; else r.d += 1;
    if (os === 0) r.cs += 1;
    if (ms === 0) r.fts += 1;
  });
  r.gd = r.gf - r.ga;
  r.pts = r.w * 3 + r.d;
  return r;
}
async function fetchTeamForm(leagueId, tid) {
  const key = leagueId + '|' + tid;
  if (TEAM_FORM_CACHE[key]) return TEAM_FORM_CACHE[key];
  try {
    const allEvents = await fetchTeamSchedule(leagueId, tid);
    const evs = allEvents.filter((e) => {
      const c = e.competitions && e.competitions[0];
      return c && c.status && c.status.type && c.status.type.state === 'post';
    }).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5).reverse();
    const form = evs.map((e) => {
      const cs = e.competitions[0].competitors || [];
      const me = cs.find((c) => String(c.team && c.team.id) === String(tid)) || {};
      const op = cs.find((c) => String(c.team && c.team.id) !== String(tid)) || {};
      const ms = me.score && me.score.displayValue != null ? Number(me.score.displayValue) : NaN;
      const os = op.score && op.score.displayValue != null ? Number(op.score.displayValue) : NaN;
      if (me.winner) return 'W';
      if (op.winner) return 'L';
      if (!Number.isNaN(ms) && !Number.isNaN(os)) return ms > os ? 'W' : ms < os ? 'L' : 'D';
      return 'D';
    });
    TEAM_FORM_CACHE[key] = form;
    return form;
  } catch (e) { return []; }
}
function teamFormGraphHtml(events, tid) {
  const rows = (events || []).filter((e) => {
    const c = e.competitions && e.competitions[0];
    return c && c.status && c.status.type && c.status.type.state === 'post';
  }).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-10).map((e) => {
    const cs = e.competitions[0].competitors || [];
    const me = cs.find((x) => String(x.team && x.team.id) === String(tid)) || {};
    const op = cs.find((x) => String(x.team && x.team.id) !== String(tid)) || {};
    const gf = me.score && me.score.displayValue != null ? Number(me.score.displayValue) : NaN;
    const ga = op.score && op.score.displayValue != null ? Number(op.score.displayValue) : NaN;
    if (Number.isNaN(gf) || Number.isNaN(ga)) return null;
    return { gf, ga, pts: gf > ga ? 3 : gf === ga ? 1 : 0, res: gf > ga ? 'W' : gf === ga ? 'D' : 'L',
      opp: (op.team && (op.team.shortDisplayName || op.team.displayName)) || '', date: (e.date || '').slice(0, 10) };
  }).filter(Boolean);
  if (rows.length < 3) return '';
  let cum = 0;
  rows.forEach((r) => { cum += r.pts; r.cum = cum; });
  const W = 320, H = 118, padL = 22, padR = 8, padT = 14, padB = 20;
  const iw = W - padL - padR, ih = H - padT - padB;
  const maxCum = Math.max(cum, 1);
  const maxG = Math.max(...rows.map((r) => Math.max(r.gf, r.ga)), 1);
  const x = (i) => padL + (rows.length === 1 ? iw / 2 : (i / (rows.length - 1)) * iw);
  const yP = (v) => padT + ih - (v / maxCum) * ih;
  const bw = Math.min(11, iw / rows.length / 2.6);
  const bars = rows.map((r, i) => {
    const cx = x(i);
    const gh = (r.gf / maxG) * (ih * 0.55), ah = (r.ga / maxG) * (ih * 0.55);
    const base = padT + ih;
    return `<rect x="${(cx - bw - 1).toFixed(1)}" y="${(base - gh).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(gh, r.gf ? 2 : 0).toFixed(1)}" class="fg-gf"><title>${esc(r.date)} vs ${esc(r.opp)} ${r.gf}-${r.ga}</title></rect>`
      + `<rect x="${(cx + 1).toFixed(1)}" y="${(base - ah).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(ah, r.ga ? 2 : 0).toFixed(1)}" class="fg-ga"><title>${esc(r.date)} vs ${esc(r.opp)} ${r.gf}-${r.ga}</title></rect>`
      + `<text x="${cx.toFixed(1)}" y="${H - 6}" class="fg-res fg-${r.res.toLowerCase()}">${r.res}</text>`;
  }).join('');
  const line = rows.map((r, i) => `${x(i).toFixed(1)},${yP(r.cum).toFixed(1)}`).join(' ');
  const dots = rows.map((r, i) => `<circle cx="${x(i).toFixed(1)}" cy="${yP(r.cum).toFixed(1)}" r="3" class="fg-dot"><title>${r.cum} ${tr('မှတ်', 'pts')}</title></circle>`).join('');
  const totGf = rows.reduce((a, r) => a + r.gf, 0), totGa = rows.reduce((a, r) => a + r.ga, 0);
  return `<div class="tp-card form-graph-card"><h4>📈 ${tr('နောက်ဆုံး ' + rows.length + ' ပွဲ ပုံစံ', 'Form — last ' + rows.length)}</h4>
    <div class="fg-legend"><span><i class="fg-sw fg-sw-pts"></i>${tr('မှတ် စုစုပေါင်း', 'Cumulative pts')} <b>${cum}</b></span><span><i class="fg-sw fg-sw-gf"></i>${tr('သွင်း', 'GF')} <b>${totGf}</b></span><span><i class="fg-sw fg-sw-ga"></i>${tr('ပေး', 'GA')} <b>${totGa}</b></span></div>
    <svg viewBox="0 0 ${W} ${H}" class="form-graph" role="img" aria-label="${tr('အသင်းပုံစံ ဂရပ်', 'Team form graph')}">
      <line x1="${padL}" y1="${padT + ih}" x2="${W - padR}" y2="${padT + ih}" class="fg-axis"/>
      <text x="2" y="${padT + 4}" class="fg-y">${maxCum}</text>
      ${bars}<polyline points="${line}" class="fg-line"/>${dots}
    </svg></div>`;
}
async function mapLimit(items, limit, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]).catch(() => []); }
  }));
  return out;
}
function setTableMode(m) { state.tableMode = m; loadTab(); }
window.setTableMode = setTableMode;
function openLeagueTable(lg) {
  state.league = lg; state.standView = 'table';
  buildLeagues();
  openLeaguePage(lg);
}
window.openLeagueTable = openLeagueTable;

async function renderStandings() {
  const sub = `
    <div class="sub-tabs">
      <button class="sub-tab${state.standView === 'table' ? ' active' : ''}" onclick="setStandView('table')">📊 ${tr('အဆင့်', 'Table')}</button>
      <button class="sub-tab${state.standView === 'scorers' ? ' active' : ''}" onclick="setStandView('scorers')">🎯 ${tr('ဂိုးသွင်း', 'Scorers')}</button>
      <button class="sub-tab${state.standView === 'assists' ? ' active' : ''}" onclick="setStandView('assists')">🅰️ Assist</button>
      <button class="sub-tab${state.standView === 'ga' ? ' active' : ''}" onclick="setStandView('ga')">⭐ G+A</button>
    </div>`;
  if (state.standView === 'scorers') { await renderScorers(sub); return; }
  if (state.standView === 'assists') { await renderAssists(sub); return; }
  if (state.standView === 'ga') { await renderGA(sub); return; }
  if (state.league === 'all') {
    const majors = LEAGUES.filter(l => ['eng.1','esp.1','ita.1','ger.1','fra.1'].includes(l.id));
    const allData = await Promise.all(majors.map(async (l) => {
      try {
        const d = await getJSON(`https://site.web.api.espn.com/apis/v2/sports/soccer/${l.id}/standings`);
        const ch = d.children && d.children[0];
        return { league: l, entries: (ch && ch.standings && ch.standings.entries) || [] };
      } catch (e) { return { league: l, entries: [] }; }
    }));
    let html = `<h2 class="section-title">${tr('အားလုံး — အဆင့်ဇယား (ထိပ်ဆုံး ၅ သင်း)', 'All — Standings (Top 5)')}</h2>${sub}`;
    allData.forEach(({ league, entries }) => {
      if (!entries.length) return;
      html += `<h3 style="margin:14px 0 6px;">${league.icon} ${esc(league.name)}</h3><table class="standings" style="width:100%;border-collapse:collapse;">`;
      html += `<tr style="background:var(--card2);"><th style="padding:6px;text-align:left;">#</th><th style="padding:6px;text-align:left;">${tr('အသင်း', 'Team')}</th><th style="padding:6px;">${tr('ပွဲ', 'P')}</th><th style="padding:6px;">${tr('နိုင်', 'W')}</th><th style="padding:6px;">${tr('သရေ', 'D')}</th><th style="padding:6px;">${tr('ရှုံး', 'L')}</th><th style="padding:6px;">${tr('မှတ်', 'Pts')}</th></tr>`;
      const stat = (en, n) => { const s = (en.stats || []).find(x => x.name === n); return s ? s.displayValue : '–'; };
      const top5 = entries.slice(0, 5);
      top5.forEach(en => {
        const tm = en.team || {};
        const mm = esc(teamLabel(tm.id && TEAMS_MM[tm.id], tm.shortDisplayName || tm.displayName || ''));
        const logo = tm.logos && tm.logos[0] ? `<img src="${esc(crestUrl(tm.logos[0].href, 64))}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : '';
        const zn = zoneOfEntry(en);
        html += `<tr${zn ? ` class="zone-row" style="--zone:${zn.color};border-bottom:1px solid var(--line);"` : ' style="border-bottom:1px solid var(--line);"'}><td style="padding:6px;">${esc(stat(en,'rank'))}</td><td class="team-cell">${logo}<span>${mm}</span></td><td style="padding:6px;text-align:center;">${esc(stat(en,'gamesPlayed'))}</td><td style="padding:6px;text-align:center;">${esc(stat(en,'wins'))}</td><td style="padding:6px;text-align:center;">${esc(stat(en,'ties'))}</td><td style="padding:6px;text-align:center;">${esc(stat(en,'losses'))}</td><td style="padding:6px;text-align:center;font-weight:bold;">${esc(stat(en,'points'))}</td></tr>`;
      });
      html += `</table>` + zoneLegendHtml(top5.map(zoneOfEntry));
    });
    content.innerHTML = html;
    stamp();
    return;
  }
  const data = await getJSON(`https://site.web.api.espn.com/apis/v2/sports/soccer/${state.league}/standings`);
  const entries = ((data && data.children) || []).flatMap((c) => (c.standings && c.standings.entries) || []);
  if (!entries.length) {
    content.innerHTML = `<h2 class="section-title">${leagueName()}</h2>${sub}<div class="empty">${tr('အဆင့်ဇယား မရသေးပါ။', 'Standings not available yet.')}</div>`;
    return;
  }
  const stat = (en, n) => {
    const s = (en.stats || []).find((x) => x.name === n);
    return s ? s.displayValue : '–';
  };
  const mode = state.tableMode || 'short';
  let forms = {};
  if (mode === 'form') {
    const got = await mapLimit(entries, 6, (en) => fetchTeamForm(state.league, (en.team || {}).id));
    entries.forEach((en, i) => { forms[(en.team || {}).id] = got[i]; });
  }
  let splits = {};
  let displayEntries = entries;
  if (mode === 'home' || mode === 'away' || mode === 'stats') {
    const got = await mapLimit(entries, 6, (en) => fetchTeamSchedule(state.league, (en.team || {}).id));
    entries.forEach((en, i) => {
      const tid = (en.team || {}).id;
      splits[tid] = teamSplit(got[i], tid, mode === 'stats' ? null : mode);
    });
    if (mode !== 'stats') {
      displayEntries = entries.slice().sort((a, b) => {
        const sa = splits[(a.team || {}).id] || {};
        const sb = splits[(b.team || {}).id] || {};
        return (sb.pts - sa.pts) || (sb.gd - sa.gd) || (sb.gf - sa.gf);
      });
    }
  }
  const modeBar = `<div class="table-modes">${[['short', tr('အတို', 'Short')], ['full', tr('အပြည့်', 'Full')], ['form', tr('ပုံစံ', 'Form')], ['home', tr('အိမ်', 'Home')], ['away', tr('အဝေး', 'Away')], ['stats', tr('အသင်းစာရင်း', 'Team stats')]].map(([m, lb]) =>
    `<button class="table-mode${mode === m ? ' active' : ''}" onclick="setTableMode('${m}')">${lb}</button>`).join('')}</div>`;
  const headCols = mode === 'full'
    ? `<th>${tr('ပွဲ', 'P')}</th><th>${tr('နိုင်', 'W')}</th><th>${tr('သရေ', 'D')}</th><th>${tr('ရှုံး', 'L')}</th><th>GF</th><th>GA</th><th>${tr('ဂိုးကွာ', 'GD')}</th><th>${tr('မှတ်', 'Pts')}</th>`
    : mode === 'form'
      ? `<th>${tr('ပွဲ', 'P')}</th><th>${tr('ဂိုးကွာ', 'GD')}</th><th>${tr('မှတ်', 'Pts')}</th><th class="form-h">${tr('နောက်ဆုံး ၅ ပွဲ', 'Last 5')}</th>`
      : mode === 'home' || mode === 'away'
        ? `<th>${tr('ပွဲ', 'P')}</th><th>${tr('နိုင်', 'W')}</th><th>${tr('သရေ', 'D')}</th><th>${tr('ရှုံး', 'L')}</th><th>${tr('ဂိုးကွာ', 'GD')}</th><th>${tr('မှတ်', 'Pts')}</th>`
        : mode === 'stats'
          ? `<th>GF</th><th>GA</th><th>${tr('ဂိုးမပေး', 'Clean sheets')}</th><th>${tr('ဂိုးမသွင်း', 'Failed to score')}</th>`
          : `<th>${tr('ပွဲ', 'P')}</th><th>${tr('ဂိုးကွာ', 'GD')}</th><th>${tr('မှတ်', 'Pts')}</th>`;
  const rows = displayEntries.map((en, rowIdx) => {
    const tm = en.team || {};
    const logo = tm.logos && tm.logos[0] ? `<img src="${esc(crestUrl(tm.logos[0].href, 64))}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : '';
    const tid = tm.id || '';
    const mm = esc(teamLabel(tid && TEAMS_MM[tid], tm.shortDisplayName || tm.displayName || ''));
    const zn = (mode === 'home' || mode === 'away') ? null : (zoneOfEntry(en) || zoneOfRank(state.league, Number(stat(en, 'rank'))));
    const sp = splits[tid] || {};
    const cells = mode === 'home' || mode === 'away'
      ? `<td>${sp.p != null ? sp.p : '–'}</td><td>${sp.w != null ? sp.w : '–'}</td><td>${sp.d != null ? sp.d : '–'}</td><td>${sp.l != null ? sp.l : '–'}</td><td>${sp.gd != null ? (sp.gd > 0 ? '+' + sp.gd : sp.gd) : '–'}</td><td class="pts">${sp.pts != null ? sp.pts : '–'}</td>`
      : mode === 'stats'
        ? `<td>${sp.gf != null ? sp.gf : '–'}</td><td>${sp.ga != null ? sp.ga : '–'}</td><td>${sp.cs != null ? sp.cs : '–'}</td><td>${sp.fts != null ? sp.fts : '–'}</td>`
        : mode === 'full'
      ? `<td>${esc(stat(en, 'gamesPlayed'))}</td><td>${esc(stat(en, 'wins'))}</td><td>${esc(stat(en, 'ties'))}</td><td>${esc(stat(en, 'losses'))}</td><td>${esc(stat(en, 'pointsFor'))}</td><td>${esc(stat(en, 'pointsAgainst'))}</td><td>${esc(stat(en, 'pointDifferential'))}</td><td class="pts">${esc(stat(en, 'points'))}</td>`
          : mode === 'form'
            ? `<td>${esc(stat(en, 'gamesPlayed'))}</td><td>${esc(stat(en, 'pointDifferential'))}</td><td class="pts">${esc(stat(en, 'points'))}</td><td class="form-c">${formDotsHtml(forms[tid])}</td>`
            : `<td>${esc(stat(en, 'gamesPlayed'))}</td><td>${esc(stat(en, 'pointDifferential'))}</td><td class="pts">${esc(stat(en, 'points'))}</td>`;
    return `<tr${zoneRowAttrs(zn, tid ? 'clickable-row' : '')}${tid ? ` onclick="openTeamDetail('${esc(tid)}')"` : ''}>
      <td>${(mode === 'home' || mode === 'away') ? rowIdx + 1 : esc(stat(en, 'rank'))}${(() => { const rc = parseInt(stat(en, 'rankChange'), 10); if (mode === 'home' || mode === 'away' || !rc) return ''; return rc > 0 ? `<span class="rank-up" title="+${rc}">▲${rc}</span>` : `<span class="rank-down" title="${rc}">▼${Math.abs(rc)}</span>`; })()}</td>
      <td class="team-cell">${logo}<span>${mm}</span></td>
      ${cells}
    </tr>`;
  }).join('');
  content.innerHTML = `
    <h2 class="section-title">${leagueName()} — ${tr('အဆင့်', 'Table')}</h2>${sub}${modeBar}
    <div class="table-wrap"><table class="standings standings-${mode}">
      <thead><tr><th>#</th><th style="text-align:left">${tr('အသင်း', 'Team')}</th>${headCols}</tr></thead>
      <tbody>${rows}</tbody>
    </table></div>${(mode === 'home' || mode === 'away') ? '' : zoneLegendHtml(entries.map((en) => zoneOfEntry(en) || zoneOfRank(state.league, Number(stat(en, 'rank')))))}`;
  stamp();
}
function setStandView(v) { state.standView = v; loadTab(); }


let TEAM_BY_MM = null;
function scorerTeamCell(team) {
  if (!TEAM_BY_MM || !Object.keys(TEAM_BY_MM).length) {
    TEAM_BY_MM = {};
    Object.entries(TEAMS_MM || {}).forEach(([id, r]) => { if (r && r.mm) TEAM_BY_MM[r.mm] = { id, abbr: r.abbr || '' }; });
  }
  const rec = TEAM_BY_MM[team];
  if (rec) return `<span class="sc-team" title="${esc(team)}"><img class="fm-crest-tap" onclick="event.stopPropagation();openTeamDetail('${esc(rec.id)}')" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(rec.id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'"><span>${esc(rec.abbr || team)}</span></span>`;
  return `<span class="sc-team"><span>${esc(team || '–')}</span></span>`;
}
function scorerTable(lastLabel, rowsHtml) {
  return `<div class="table-wrap"><table class="scorer-table">
    <colgroup><col class="sc-c-rank"><col><col class="sc-c-team"><col class="sc-c-val"></colgroup>
    <thead><tr><th>#</th><th>${tr('ကစားသမား', 'Player')}</th><th>${tr('အသင်း', 'Team')}</th><th class="sc-val-h">${lastLabel}</th></tr></thead>
    <tbody>${rowsHtml}</tbody></table></div>`;
}

async function renderAssists(sub) {
  showLoading(tr('Assist စာရင်း ဆွဲနေသည်…', 'Loading assists…'));
  try {
    const data = await getJSON('scorers.json');
    let leaders = state.league === 'all'
      ? Object.entries(data.assists || {}).flatMap(([lg, arr]) => (arr || []).slice(0, 3).map((x) => ({ ...x, team: (x.team || '') }))).sort((a, b) => (b.assists || 0) - (a.assists || 0)).slice(0, 10)
      : ((data.assists || {})[state.league]) || [];
    if (!leaders.length && state.league !== 'all') leaders = (await espnLeaders(state.league)).assists;
    const rows = leaders.slice(0, 15).map((l, i) => {
      const a = (l.assists != null && l.assists !== '–') ? l.assists : '–';
      const nm = l.pid ? `<button class="player-link" onclick="openPlayerDetail('${esc(l.pid)}')">${esc(l.player || '–')}</button>` : esc(l.player || '–');
      return `<tr><td class="sc-rank">${i + 1}</td><td class="sc-player">${nm}</td><td>${scorerTeamCell(l.team)}</td><td class="sc-val">🅰️ ${esc(a)}</td></tr>`;
    });
    content.innerHTML = `
      <h2 class="section-title">${leagueName()} — ${tr('Assist အများဆုံး', 'Top assists')}</h2>${sub}
      ${rows.length ? scorerTable('Assist', rows.join(''))
        : `<div class="empty">${tr('Assist စာရင်း မရသေးပါ။', 'Assists not available yet.')}</div>`}`;
  } catch (e) {
    content.innerHTML = `<h2 class="section-title">${leagueName()}</h2>${sub}<div class="empty">${tr('Assist စာရင်း ဆွဲမရသေးပါ။', 'Could not load assists.')}</div>`;
  }
  stamp();
}

async function renderGA(sub) {
  showLoading(tr('G+A စာရင်း ဆွဲနေသည်…', 'Loading G+A…'));
  try {
    const data = await getJSON('scorers.json');
    const lgKeys = state.league === 'all' ? Object.keys(data.leagues || {}) : [state.league];
    const byPid = {};
    lgKeys.forEach((lg) => {
      ((data.leagues || {})[lg] || []).forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { player: x.player, team: x.team, pid: x.pid, goals: 0, assists: 0 }; byPid[k].goals += Number(x.goals) || 0; });
      ((data.assists || {})[lg] || []).forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { player: x.player, team: x.team, pid: x.pid, goals: 0, assists: 0 }; byPid[k].assists += Number(x.assists) || 0; });
    });
    if (!Object.keys(byPid).length && state.league !== 'all') {
      const espn = await espnLeaders(state.league);
      espn.scorers.forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { player: x.player, team: x.team, pid: x.pid, goals: 0, assists: 0 }; byPid[k].goals += Number(x.goals) || 0; });
      espn.assists.forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { player: x.player, team: x.team, pid: x.pid, goals: 0, assists: 0 }; byPid[k].assists += Number(x.assists) || 0; });
    }
    const leaders = Object.values(byPid).map((x) => ({ ...x, ga: x.goals + x.assists }))
      .sort((a, b) => b.ga - a.ga || b.goals - a.goals).slice(0, 15);
    const rows = leaders.map((l, i) => {
      const nm = l.pid ? `<button class="player-link" onclick="openPlayerDetail('${esc(l.pid)}')">${esc(l.player || '–')}</button>` : esc(l.player || '–');
      return `<tr><td class="sc-rank">${i + 1}</td><td class="sc-player">${nm}<small class="ga-sub">⚽${l.goals} 🅰️${l.assists}</small></td><td>${scorerTeamCell(l.team)}</td><td class="sc-val">${l.ga}</td></tr>`;
    });
    content.innerHTML = `<h2 class="section-title">${leagueName()} — ${tr('ဂိုး+Assist အများဆုံး', 'Goals + Assists')}</h2>${sub}
      ${rows.length ? scorerTable('G+A', rows.join('')) : `<div class="empty">${tr('စာရင်း မရသေးပါ။', 'Not available yet.')}</div>`}`;
  } catch (e) {
    content.innerHTML = `<h2 class="section-title">${leagueName()}</h2>${sub}<div class="empty">${tr('စာရင်း ဆွဲမရသေးပါ။', 'Could not load.')}</div>`;
  }
  stamp();
}
async function renderScorers(sub) {
  showLoading(tr('ဂိုးသွင်းစာရင်း ဆွဲနေသည်…', 'Loading scorers…'));
  try {
    const data = await getJSON('scorers.json'); // pre-built VM-side daily (no browser API issues)
    let leaders = state.league === 'all'
      ? Object.entries(data.leagues || {}).flatMap(([lg, arr]) => (arr || []).slice(0, 3)).sort((a, b) => (b.goals || 0) - (a.goals || 0)).slice(0, 10)
      : ((data.leagues || {})[state.league]) || [];
    if (!leaders.length && state.league !== 'all') leaders = (await espnLeaders(state.league)).scorers;
    const rows = leaders.slice(0, 15).map((l, i) => {
      const goals = (l.goals != null && l.goals !== '–') ? l.goals : '–';
      const nm = l.pid ? `<button class="player-link" onclick="openPlayerDetail('${esc(l.pid)}')">${esc(l.player || '–')}</button>` : esc(l.player || '–');
      return `<tr><td class="sc-rank">${i + 1}</td><td class="sc-player">${nm}</td><td>${scorerTeamCell(l.team)}</td><td class="sc-val">⚽ ${esc(goals)}</td></tr>`;
    });
    content.innerHTML = `
      <h2 class="section-title">${leagueName()} — ${tr('ဂိုးသွင်းအများဆုံး', 'Top scorers')}</h2>${sub}
      ${rows.length ? scorerTable(tr('ဂိုး', 'Goals'), rows.join(''))
        : `<div class="empty">${tr('ဂိုးသွင်းစာရင်း မရသေးပါ။', 'Scorers not available yet.')}</div>`}`;
  } catch (e) {
    content.innerHTML = `<h2 class="section-title">${leagueName()}</h2>${sub}<div class="empty">${tr('ဂိုးသွင်းစာရင်း ဆွဲမရသေးပါ။', 'Could not load scorers.')}</div>`;
  }
  stamp();
}



const SB_URL = 'https://kdoxinvdysheifvaazfb.supabase.co';
const SB_KEY = 'sb_publishable_3ONYUvbOWGsKIAqiz5ROWQ_4eNPLCWM';
const sbHeaders = {
  'apikey': SB_KEY,
  'Authorization': 'Bearer ' + SB_KEY,
  'Content-Type': 'application/json'
};
async function sbGet(path) {
  try {
    const r = await fetch(SB_URL + '/rest/v1/' + path, {headers: sbHeaders});
    return await r.json();
  } catch(e) { return null; }
}
async function sbPost(path, data) {
  try {
    await fetch(SB_URL + '/rest/v1/' + path, {method: 'POST', headers: sbHeaders, body: JSON.stringify(data)});
  } catch(e) {}
}
async function sbPatch(path, data) {
  try {
    await fetch(SB_URL + '/rest/v1/' + path, {method: 'PATCH', headers: sbHeaders, body: JSON.stringify(data)});
  } catch(e) {}
}

function parseFB() {}

function filterPreds() {
  const q = (document.getElementById('pred-search').value || '').toLowerCase().trim();
  document.querySelectorAll('.pred-card').forEach(card => {
    const text = card.getAttribute('data-search') || '';
    card.style.display = (!q || text.includes(q)) ? '' : 'none';
  });
}
async function renderPredictions() {
  let data = null;
  try { data = await getJSON('predictions.json'); } catch (e) { data = null; }
  const predsAll = (data && data.predictions) || [];
  const preds = predsAll.filter((p) => !p.date || new Date(p.date).getTime() > Date.now() - 3 * 3600000);
  const shown = state.league === 'all' ? preds : preds.filter((p) => leagueIdOfName(p.league) === state.league);
  const confLabel = { high: tr('ယုံကြည်မှုမြင့်', 'High confidence'), medium: tr('အလယ်အလတ်', 'Medium'), low: tr('သတိထား', 'Low') };
  const confClass = { high: 'conf-high', medium: 'conf-med', low: 'conf-low' };
  let recHtml = '';
  const recMap = {};
  try {
    const rec = await getJSON('prediction_results.json');
    (rec.results || []).forEach(r => { recMap[r.home + '|' + r.away] = r; });
    // Zaw 2026-11-08: show ONE day only, not the all-time total — latest day with resolved results
    const byDay = {};
    (rec.results || []).forEach(r => {
      if (r.outcome !== 'correct' && r.outcome !== 'wrong') return;
      const d = String(r.date || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
      byDay[d] = byDay[d] || { resolved: 0, correct: 0 };
      byDay[d].resolved++;
      if (r.outcome === 'correct') byDay[d].correct++;
    });
    const days = Object.keys(byDay).sort();
    if (days.length) {
      const d = days[days.length - 1];
      const s = byDay[d];
      const pct = ((s.correct / s.resolved) * 100).toFixed(1);
      let dLabel = d;
      try { dLabel = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short' }).format(new Date(d + 'T12:00:00+06:30')); } catch (e) {}
      recHtml = `<div class="pred-record">📊 ${tr('ခန့်မှန်းမှတ်တမ်း', 'Prediction record')} (${dLabel}): <b>${s.correct} ${tr('မှန်', 'correct')} / ${s.resolved} ${tr('ပွဲ', 'matches')} (${pct}%)</b> — ${tr('တစ်ရက်စာပဲ ပြထားတာပါ', 'one day only')}</div>`;
    }
  } catch (e) {}
  let html = `<h2 class="section-title">🔮 ${tr('ပွဲကြို ခန့်မှန်း သုံးသပ်ချက်', 'Match predictions')} — KZZ Football Analysis (${leagueName()})</h2>${recHtml}`;
  if (data && data.updated) {
    let upd = data.updated;
    try { upd = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(data.updated)); } catch (e) {}
    html += `<div class="refresh-line">${tr('နောက်ဆုံးခန့်မှန်းချက်:', 'Latest predictions:')} ${esc(upd)}</div>`;
  }
  if (!shown.length) {
    html += `<div class="empty">${preds.length ? tr('ရွေးထားတဲ့ လိဂ်အတွက် ခန့်မှန်းချက် မရှိသေးပါ။', 'No predictions for this league yet.') : tr('နောက်ပွဲတွေအတွက် ခန့်မှန်းချက်အသစ် မကြာမီ လာမယ်။', 'New predictions for upcoming matches coming soon.')}</div>`;
  } else {
    html += shown.map((p) => {
      let probHtml = '';
      if (p.prob_home != null && p.prob_draw != null && p.prob_away != null) {
        probHtml = `<div class="pred-prob">
          <div class="prob-bar">
            <div class="prob-home" style="width:${p.prob_home}%"></div><div class="prob-draw" style="width:${p.prob_draw}%"></div><div class="prob-away" style="width:${p.prob_away}%"></div>
          </div>
          <div class="prob-labels"><span>🏠 ${p.prob_home}%</span><span>🤝 ${p.prob_draw}%</span><span>✈️ ${p.prob_away}%</span></div>
        </div>`;
      }
      const searchText = ((p.home || "") + " " + (p.away || "") + " " + (p.league || "") + " " + (p.reason_mm || "")).toLowerCase();
      const rec = recMap[(p.home || '') + '|' + (p.away || '')];
      const recBadge = rec && rec.outcome === 'correct' ? `<div class="pred-result correct">✅ ${tr('မှန်တယ်', 'Correct')} (${esc(rec.score || '')})</div>`
        : rec && rec.outcome === 'wrong' ? `<div class="pred-result wrong">❌ ${tr('မှားတယ်', 'Wrong')} (${esc(rec.score || '')})</div>` : '';
      return `
      <div class="pred-card" data-search="${esc(searchText)}">
        <div class="pred-match">${esc(p.home)} vs ${esc(p.away)}</div>
        <div class="pred-meta">${esc(p.league || '')} ${p.date ? '• ' + esc(fmtDateTime(p.date)) : ''}</div>
        <div class="pred-pick">👉 ${esc(contentField(p, 'pick', ['pick_en']))} <span class="${confClass[p.confidence] || ''}">(${esc(confLabel[p.confidence] || '')})</span></div>
        ${recBadge}
        ${probHtml}
        ${contentField(p, 'reason_mm', ['en_reason', 'reason_en']) ? `<div class="pred-reason">${esc(contentField(p, 'reason_mm', ['en_reason', 'reason_en']))}</div>` : ''}
        ${socialButtons(p.home + '-' + p.away + '-' + (p.date || ''), p.home + ' vs ' + p.away)}
      </div>`;
    }).join('');
  }
  html += `<div class="pred-disclaimer">${tr('⚠️ ခန့်မှန်းချက်များသည် အကြံပြုချက်သာဖြစ်ပြီး အာမခံချက် မဟုတ်ပါ။', '⚠️ Predictions are opinions only, not guarantees.')}</div>`;
  content.innerHTML = html;
  stamp();
  parseFB();
  loadAllSocial();
}

/* ---------- news ---------- */


function socialButtons(id, title) {
  const safeId = String(id).replace(/[^a-zA-Z0-9-]/g, '-');
  const liked = localStorage.getItem('kzz-like-' + safeId) ? 'liked' : '';
  return `<div class="social-row">
    <button class="share-btn like-btn ${liked}" onclick="event.stopPropagation();toggleLike(this,'${safeId}')">👍 Like <span id="like-${safeId}">0</span></button>
    <button class="share-btn" onclick="event.stopPropagation();toggleCommentBox('${safeId}')">💬 Comment (<span id="ccount-${safeId}">0</span>)</button>
    <button class="share-btn" onclick="event.stopPropagation();sharePost('${safeId}')">🔗 Share (<span id="share-${safeId}">0</span>)</button>
  </div>
  <div class="comment-box" id="cbox-${safeId}" style="display:none">
    <div class="comment-list" id="clist-${safeId}"><div style="color:#888;font-size:12px">Loading...</div></div>
    <div class="comment-form-row">
      <textarea id="ctext-${safeId}" placeholder="${tr('Comment ရေးပါ...', 'Write a comment...')}" rows="1" maxlength="500"></textarea>
      <button class="share-btn" onclick="event.stopPropagation();postComment('${safeId}')">${tr('ပို့မယ်', 'Send')}</button>
    </div>
  </div>`;
}
async function loadSocial(safeId) {
  // Load like count
  const likes = await sbGet('likes?id=eq.' + encodeURIComponent(safeId));
  const likeCount = (likes && likes[0]) ? likes[0].count : 0;
  const likeEl = document.getElementById('like-' + safeId);
  if (likeEl) likeEl.textContent = likeCount;
  // Load share count
  const shares = await sbGet('shares?id=eq.' + encodeURIComponent(safeId));
  const shareCount = (shares && shares[0]) ? shares[0].count : 0;
  const shareEl = document.getElementById('share-' + safeId);
  if (shareEl) shareEl.textContent = shareCount;
  // Load comments
  const comments = await sbGet('comments?post_id=eq.' + encodeURIComponent(safeId) + '&order=created_at');
  const listEl = document.getElementById('clist-' + safeId);
  const countEl = document.getElementById('ccount-' + safeId);
  if (comments && listEl) {
    if (!comments.length) {
      listEl.innerHTML = '<div style="color:#888;font-size:12px">' + tr('Comment မရှိသေးပါ', 'No comments yet') + '</div>';
    } else {
      listEl.innerHTML = comments.map(c => {
        const d = new Date(c.created_at);
        const t = d.toLocaleString('en-GB', {timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'});
        return `<div class="comment-item"><b>${esc(c.name || 'Anonymous')}</b>: ${esc(c.text)}<br><small>${esc(t)}</small></div>`;
      }).join('');
    }
    if (countEl) countEl.textContent = comments.length;
  }
}
async function loadAllSocial() {
  const ids = [...document.querySelectorAll('[id^="like-"]')].map((el) => el.id.replace('like-', ''));
  if (!ids.length) return;
  const inList = 'in.(' + ids.map((i) => '"' + i.replace(/"/g, '') + '"').join(',') + ')';
  const [likes, shares, comments] = await Promise.all([
    sbGet('likes?select=id,count&id=' + inList),
    sbGet('shares?select=id,count&id=' + inList),
    sbGet('comments?select=post_id&post_id=' + inList),
  ]);
  const lm = {}; (likes || []).forEach((r) => { lm[r.id] = r.count; });
  const sm = {}; (shares || []).forEach((r) => { sm[r.id] = r.count; });
  const cm = {}; (comments || []).forEach((r) => { cm[r.post_id] = (cm[r.post_id] || 0) + 1; });
  ids.forEach((id) => {
    const le = document.getElementById('like-' + id); if (le) le.textContent = lm[id] || 0;
    const se = document.getElementById('share-' + id); if (se) se.textContent = sm[id] || 0;
    const ce = document.getElementById('ccount-' + id); if (ce) ce.textContent = cm[id] || 0;
  });
}
function toggleLike(btn, safeId) {
  const key = 'kzz-like-' + safeId;
  const span = btn.querySelector('span');
  const alreadyLiked = localStorage.getItem(key);
  sbGet('likes?id=eq.' + encodeURIComponent(safeId)).then(likes => {
    let count = (likes && likes[0]) ? likes[0].count : 0;
    const exists = likes && likes[0];
    if (alreadyLiked) {
      localStorage.removeItem(key);
      count = Math.max(0, count - 1);
      btn.classList.remove('liked');
    } else {
      localStorage.setItem(key, '1');
      count++;
      btn.classList.add('liked');
    }
    span.textContent = count;
    if (exists) sbPatch('likes?id=eq.' + encodeURIComponent(safeId), {count: count});
    else sbPost('likes', {id: safeId, count: count});
  });
}
function toggleCommentBox(safeId) {
  const box = document.getElementById('cbox-' + safeId);
  if (box) { const open = box.style.display === 'none'; box.style.display = open ? 'block' : 'none'; if (open) loadSocial(safeId); }
}
function postComment(safeId) {
  const textEl = document.getElementById('ctext-' + safeId);
  const text = textEl.value.trim().slice(0, 500);
  if (!text) { alert(tr('Comment ရေးပါ', 'Write a comment')); return; }
  sbPost('comments', {post_id: safeId, name: 'Anonymous', text: text}).then(() => {
    textEl.value = '';
    loadSocial(safeId);
  });
}
function sharePost(safeId) {
  const url = 'https://luuzoe.github.io/kzzfootballive/';
  // Increment global share count
  sbGet('shares?id=eq.' + encodeURIComponent(safeId)).then(rows => {
    const c = (rows && rows[0]) ? rows[0].count + 1 : 1;
    if (rows && rows[0]) sbPatch('shares?id=eq.' + encodeURIComponent(safeId), {count: c});
    else sbPost('shares', {id: safeId, count: 1});
    const el = document.getElementById('share-' + safeId);
    if (el) el.textContent = c;
  });
  // Show subtle toast instead of alert popup
  const showToast = (msg) => {
    let toast = document.getElementById('share-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'share-toast';
      toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#333;color:#fff;padding:10px 20px;border-radius:20px;font-size:14px;z-index:9999;opacity:0;transition:opacity 0.3s;';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 2000);
  };
  const doCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => showToast(tr('Link ကူးပြီးပြီ! 📋', 'Link copied! 📋'))).catch(() => showToast('Link: ' + url));
    } else { showToast('Link: ' + url); }
  };
  // Try native share first (mobile + modern desktop browsers)
  try {
    if (navigator.share) {
      navigator.share({title: 'KZZ Football Live', text: tr('KZZ Football Live — ဘောလုံးတိုက်ရိုက်', 'KZZ Football Live — Live scores'), url: url}).catch((err) => {
        // User cancelled = do nothing. Other error = silent copy.
        if (err && err.name !== 'AbortError') doCopy();
      });
    } else { doCopy(); }
  } catch (e) { doCopy(); }
}
async function renderNews() {
  let data = null;
  try { data = await getJSON('news.json'); } catch (e) { data = null; }
  const items = (data && data.news) || [];
  const shown = state.league === 'all' ? items : items.filter((n) => { const ls = leaguesOfText((n.title || '') + ' ' + (n.body || '') + ' ' + (n.title_mm || '') + ' ' + (n.body_mm || '')); return ls.size === 0 || ls.has(state.league); });
  let html = `<h2 class="section-title">📰 ${tr('ဘောလုံးသတင်းများ', 'Football news')} (${leagueName()})</h2>`;  if (data && data.updated) {
    let upd = data.updated;
    try { upd = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(data.updated)); } catch (e) {}
  }
  if (!shown.length) {
    html += `<div class="empty">${items.length ? tr('ရွေးထားတဲ့ လိဂ်အတွက် သတင်း မရှိသေးပါ။', 'No news for this league yet.') : tr('သတင်းတွေ မကြာမီ လာမယ်။', 'News coming soon.')}</div>`;
  } else {
    html += shown.map((n) => {
      const nTitle = contentField(n, 'title_mm', ['title_en', 'title']);
      const body = esc(contentField(n, 'body_mm', ['body_en', 'body'])).replace(/\n/g, '<br>');
      const when = n.published ? esc(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(n.published))) : '';
      return `
      <article class="news-card" data-search="${esc(((n.title_mm || '') + ' ' + (n.body_mm || '') + ' ' + (n.title || '') + ' ' + (n.body || '')).toLowerCase())}">
        ${n.image ? `<img class="news-img" width="800" height="450" src="${esc(n.image)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
        <div class="news-body">
          <h3 class="news-title">${esc(nTitle)}</h3>
          ${transferFeeHtml(n)}
          <div class="news-text">${body}</div>
          <div class="news-meta">📰 ${esc(n.source || '')}${when ? ' • ' + when : ''}${(() => { if (!n.published) return ''; const mins = Math.max(0, Math.round((Date.now() - new Date(n.published)) / 60000)); const rel = mins < 60 ? mins + tr(' မိနစ်အကြာ', 'm ago') : mins < 1440 ? Math.round(mins / 60) + tr(' နာရီအကြာ', 'h ago') : Math.round(mins / 1440) + tr(' ရက်အကြာ', 'd ago'); return ' • ' + rel; })()}${n.fb_url ? ` • <a href="${esc(n.fb_url)}" target="_blank" rel="noopener">${tr('Facebook မှာ ကြည့်ရန်', 'View on Facebook')}</a>` : ''}</div>
          ${socialButtons(n.id || '', nTitle)}
        </div>
      </article>`;
    }).join('');
  }
  content.innerHTML = html;
  stamp();
  parseFB();
  loadAllSocial();
}

/* ---------- theme ---------- */
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('kzz-theme', next);
  const btn = document.getElementById('themeBtn');
  if (btn) btn.innerHTML = next === 'light' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19"/></svg>';
}
(function initTheme() {
  const saved = localStorage.getItem('kzz-theme');
  const theme = saved === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('themeBtn');
    if (btn) btn.innerHTML = theme === 'light' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19"/></svg>';
  });
})();

/* ---------- language toggle ---------- */
function applyStaticLang() {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'my';
  const lb = document.getElementById('langBtn');
  if (lb) { lb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg><span>' + (LANG === 'en' ? 'မြန်မာ' : 'EN') + '</span>'; lb.title = tr('ဘာသာစကား', 'Language'); }
  const tb = document.getElementById('themeBtn');
  if (tb) tb.title = tr('အလင်း/အမှောင်', 'Light / Dark');
  const tag = document.querySelector('.tagline');
  if (tag) tag.textContent = tr('ဘောလုံးတိုက်ရိုက် — Live Scores • Fixtures • Standings • Predictions', 'Live Scores • Fixtures • Standings • Predictions');
  const gs = document.getElementById('globalSearch');
  if (gs) gs.placeholder = tr('အသင်းရှာမည်', 'Search team');
  const fl = document.getElementById('favLabel');
  if (fl) fl.innerHTML = '<span class="fav-star-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg></span>' + tr('အကြိုက်ဆုံး', 'Following');
  const fc = document.getElementById('favClear');
  if (fc) fc.title = tr('အကုန်ဖျက်မယ်', 'Clear all');
  const foot = { 'contact.html': ['ဆက်သွယ်ရန်', 'Contact'], 'terms.html': ['စည်းကမ်းချက်များ', 'Terms'], 'privacy.html': ['ကိုယ်ရေးကိုယ်တာ', 'Privacy'], 'about.html': ['အကြောင်း', 'About'] };
  document.querySelectorAll('.site-footer a').forEach((a) => {
    const v = foot[a.getAttribute('href')];
    if (v) a.textContent = tr(v[0], v[1]);
  });
  const nav = { matches: ['ပွဲများ', 'Matches'], standings: ['အဆင့်', 'Table'], news: ['သတင်း', 'News'], highlights: ['Highlights', 'Highlights'], predictions: ['ခန့်မှန်း', 'Predict'] };
  document.querySelectorAll('.bnav-item').forEach((b) => {
    const v = nav[b.dataset.group];
    const lab = b.querySelector('.bnav-label');
    if (v && lab) lab.textContent = tr(v[0], v[1]);
  });
  const ld = document.querySelector('#content .loading');
  if (ld) ld.textContent = tr('ဒေတာဆွဲနေသည်…', 'Loading…');
  updateBellBtn();
}
function toggleLang() {
  LANG = LANG === 'en' ? 'my' : 'en';
  try { localStorage.setItem('kzz-lang', LANG); } catch (e) {}
  applyStaticLang();
  buildLeagues();
  buildTabs();
  renderFavChips();
  populateFavSelect();
  if (overlayIsOpen()) closeAllModal();
  loadTab();
}
window.toggleLang = toggleLang;

/* ---------- news search ---------- */
function filterNews(q) {
  q = (q || '').toLowerCase().trim();
  document.querySelectorAll('.news-card').forEach(card => {
    const text = card.getAttribute('data-search') || '';
    card.style.display = (!q || text.includes(q)) ? '' : 'none';
  });
}

/* ---------- match detail ---------- */

function filterAnalyses() {
  const q = (document.getElementById('analysis-search').value || '').toLowerCase().trim();
  document.querySelectorAll('.analysis-card').forEach(card => {
    const text = card.getAttribute('data-search') || '';
    card.style.display = (!q || text.includes(q)) ? '' : 'none';
  });
}
async function renderScorersTab() {
  let data = null;
  try { data = await getJSON('scorers.json'); } catch (e) { data = null; }
  const leagues = (data && data.leagues) || {};
  const names = {}; LEAGUES.forEach((l) => { names[l.id] = l.icon + ' ' + leagueLabel(l); });
  let html = `<h2 class="section-title">🥇 ${tr('ဂိုးသွင်းအများဆုံး', 'Top scorers')}</h2>`;
  for (const [key, name] of Object.entries(names)) {
    const players = leagues[key] || [];
    if (!players.length) continue;
    html += `<h3 style="margin:14px 0 6px;">${name}</h3>`;
    const srows = players.slice(0, 10).map(p => {
      const nm = p.pid ? `<button class="player-link" onclick="openPlayerDetail('${esc(p.pid)}')">${esc(p.player)}</button>` : esc(p.player);
      return `<tr><td class="sc-rank">${esc(p.rank)}</td><td class="sc-player">${nm}</td><td>${scorerTeamCell(p.team)}</td><td class="sc-val">⚽ ${esc(p.goals)}</td></tr>`;
    }).join('');
    html += scorerTable(tr('ဂိုး', 'Goals'), srows);
  }
  content.innerHTML = html;
  stamp();
  parseFB();
}
async function renderHighlights() {
  let html = `<h2 class="section-title">🎬 ${tr('ဟိုက်လိုက် ဗီဒီယိုများ', 'Highlight videos')}</h2><p class="hl-note">${tr('ဗီဒီယိုများ ကြည့်မရပါက VPN ခံ ကြည့်ပါ', 'If a video will not play, try a VPN')}</p>`;
  html += `<div class="highlights-grid">`;
  const videos = [
{ id: "X_XonCRRCB8", title: "Liverpool vs Coventry City 2-1 HIGHLIGHTS • Mac Allister & Nyoni Goals! • Premier League 2027", channel: "Dollar VFX", date: "Jan 2, 2027" },
{ id: "JYzA1EAyBAE", title: "Arsenal vs Ipswich Town 2-0 | Martin Ødegaard Brace | All Goals & Highlights | Premier League 2027", channel: "FOOTOPIA", date: "Jan 2, 2027" },
{ id: "ShkDJshylGk", title: "RAYO VALLECANO 1 - 2 ATLÉTICO DE MADRID | RESUMEN LALIGA EA SPORTS", channel: "LALIGA EA SPORTS", date: "Jan 2, 2027" },
{ id: "Im0zmR07clk", title: "Brighton vs Manchester United 4-2 HIGHLIGHTS & All Goals • Premier League 2027", channel: "Dollar VFX", date: "Jan 2, 2027" },
{ id: "LF7igwAX98g", title: "Villa 2-5 Liverpool | Premier League Highlights", channel: "Aston Villa Football Club", date: "Dec 30, 2026" },
{ id: "8vxCm-74A6o", title: "Ipswich Town 0-4 Chelsea | HIGHLIGHTS | Premier League 26/27", channel: "Chelsea Football Club", date: "Dec 30, 2026" },
{ id: "PlKcAH2O8y4", title: "Fulham vs Arsenal 1-2 | Extended Highlights & All Goals | Premier League 2026/27", channel: "الهاني فون - ELHanyfon", date: "Dec 30, 2026" },
{ id: "Z3gnMuCjVRg", title: "Defeat at Old Trafford | Manchester United 2-0 Sunderland AFC | Premier League Highlights", channel: "Sunderland AFC", date: "Dec 30, 2026" },
{ id: "HusKiIGRLXc", title: "EXTENDED HIGHLIGHTS | Everton 0-0 Man City | 2026 rounded off with a point!", channel: "Man City", date: "Dec 29, 2026" },
{ id: "UMA3ALFxkQI", title: "Marmoush strikes! | Tottenham 1-1 Brighton | Premier League Highlights", channel: "Tottenham Hotspur", date: "Dec 29, 2026" },
{ id: "QXABracOe8s", title: "DENIED BY DISASI ⛔️ | Crystal Palace 1-1 Arsenal | Premier League Highlights", channel: "Crystal Palace FC", date: "Dec 27, 2026" },
{ id: "ndTP6hbgmmY", title: "Man Utd 2-0 Nott'm Forest | Highlights", channel: "Manchester United", date: "Dec 27, 2026" },
{ id: "Nu9nbWH9OVA", title: "Coventry City 1-3 Chelsea | HIGHLIGHTS | Premier League 26/27", channel: "Chelsea Football Club", date: "Dec 27, 2026" },
{ id: "bvarMS5Eyd4", title: "HIGHLIGHTS | Newcastle 1-2 Man City | Haaland and Doku on target in Boxing Day victory!", channel: "Man City", date: "Dec 26, 2026" },
{ id: "vkwF2yyyL3E", title: "SUPER John Egan Brings Tigers Level Against Liverpool! Hull City 1-1 Liverpool", channel: "Hull City", date: "Dec 26, 2026" },
{ id: "9aBysHOLm3w", title: "Maddison scores again! 🎯 | Tottenham 1-0 Bournemouth", channel: "Tottenham Hotspur", date: "Dec 26, 2026" },
{ id: "_sA3AZMIEBE", title: "INTER FALL TO LAZIO AT SAN SIRO IN SUPERCOPPA FINAL | INTER 1-2 LAZIO | HIGHLIGHTS", channel: "Inter", date: "Dec 22, 2026" },
{ id: "Bok8A8zRau0", title: "Chelsea 0-2 Aston Villa | HIGHLIGHTS | Premier League 2026/27", channel: "Chelsea Football Club", date: "Dec 21, 2026" },
{ id: "Y4707hCQ3as", title: "RC DEPORTIVO 0 - 3 REAL MADRID | RESUMEN LALIGA EA SPORTS", channel: "LALIGA EA SPORTS", date: "Dec 20, 2026" },
{ id: "GMQVzvfaQkw", title: "Points Shared In Four-Goal Thriller | ATALANTA-NAPOLI | HIGHLIGHTS | Serie A 2026/27", channel: "Serie A", date: "Dec 20, 2026" },
{ id: "q8cYJ7AG1v8", title: "Arsenal 3-2 Man Utd | Highlights", channel: "Manchester United", date: "Dec 20, 2026" },
{ id: "4YJIo8-_ikU", title: "CELTA 0 - 2 ATLÉTICO DE MADRID | RESUMEN LALIGA EA SPORTS", channel: "LALIGA EA SPORTS", date: "Dec 20, 2026" },
{ id: "dnrP90hkw84", title: "FC BARCELONA 3 vs 0 REAL SOCIEDAD | LALIGA 2026/27 MD17", channel: "FC Barcelona", date: "Dec 19, 2026" },
{ id: "8KjY0XMO2aw", title: "Saint Pierre Milizac 0-6 PSG | HIGHLIGHTS | Coupe de France 2026/27", channel: "PSG - Paris Saint-Germain", date: "Dec 19, 2026" },
{ id: "Ra8aiwdMw6A", title: "Juve Strikers Sink Roma | ROMA-JUVENTUS | HIGHLIGHTS | Serie A 2026/27", channel: "Serie A", date: "Dec 19, 2026" },
{ id: "x-60PtVXA_U", title: "Nkunku stars as Leipzig knock Dortmund off top spot! | RB LEIPZIG - BORUSSIA DORTMUND | Highlights", channel: "Bundesliga", date: "Dec 19, 2026" },
{ id: "4k06BmzjORg", title: "Liverpool 2-1 Tottenham | Premier League Highlights", channel: "Tottenham Hotspur", date: "Dec 19, 2026" },
{ id: "4Q19WexL1jM", title: "Pulisic And Paz On Target At San Siro | MILAN-COMO | HIGHLIGHTS | Serie A 2026/27", channel: "Serie A", date: "Dec 19, 2026" },
{ id: "woaWgq1axhE", title: "Battling Display At The Etihad | Manchester City 2-1 Hull City | Premier League Highlights", channel: "Hull City", date: "Dec 19, 2026" },
{ id: "qqgTYCGf1Hk", title: "Leverkusen Run Riot! | BAYER 04 LEVERKUSEN - EINTRACHT FRANKFURT | Highlights | MD 14 – Bundesliga", channel: "Bundesliga", date: "Dec 19, 2026" },
{ id: "lfEnsErFD8o", title: "Best of: Mo Salah 2019/20 | Premier League Champion", channel: "Liverpool FC", date: "Classic" },
{ id: "STsFQj4aZM0", title: "Mo Salah's 100 Liverpool goals | Chelsea screamer, Man Utd celebration & penalty in Madrid", channel: "Liverpool FC", date: "Classic" },
{ id: "cGJBKbManZE", title: "Mo Salah's 100 Liverpool Premier League goals", channel: "Liverpool FC", date: "Classic" },
{ id: "o3L8DGeNqHg", title: "Thierry Henry: Top Premier League goals", channel: "Arsenal", date: "Classic" },
{ id: "VMqeFyAqNBo", title: "Cristiano Ronaldo Top 100 Goals | Best Goals of All Time", channel: "Richard Mattos", date: "Classic" },
{ id: "TrPCZvEixlA", title: "Cristiano Ronaldo: TOP 20 GOALS!", channel: "Manchester United", date: "Classic" },
{ id: "jRtJ9F0xaT0", title: "EVERY Thierry Henry Goal For Arsenal In The Premier League", channel: "Arsenal", date: "Classic" },
{ id: "LbZMKeGD4yw", title: "TOP 10: WAYNE ROONEY GOALS", channel: "Everton Football Club", date: "Classic" },
{ id: "Pq_i5yzIZa0", title: "SERGIO AGUERO | RAINING GOALS | EVERY PREMIER LEAGUE GOAL SCORED | MAN CITY", channel: "Man City", date: "Classic" },
{ id: "DlceSLFU7co", title: "Every Steven Gerrard Goal | Cup Final screamers, Istanbul", channel: "Liverpool FC", date: "Classic" },
{ id: "i1p5PAgNvR0", title: "All 200 Mo Salah Goals For Liverpool", channel: "Liverpool FC", date: "Classic" },
{ id: "t5PtlOA0Ksc", title: "ALL 57 Mo Salah Goals and Assist from 2024/25", channel: "Liverpool FC", date: "Classic" },
];
  html += videos.map(v => `
    <div class="highlight-card" onclick="openHighlight('${v.id}', '${esc(v.title).replace(/'/g, "&#39;")}')">
      <div class="hl-thumb">
        <img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" loading="lazy" decoding="async" alt="${esc(v.title)}">
        <div class="hl-play">▶</div>
      </div>
      <h3 class="hl-title">${esc(v.title)}</h3>
      <p class="hl-meta">📺 ${esc(v.channel)}${v.date ? " • " + esc(v.date) : ""}</p>
    </div>
  `).join('');
  html += `</div>`;
  window.openHighlight = function(id, title) {
    pushOverlayHistory();
    let modal = document.getElementById('highlight-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'highlight-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
      modal.onclick = function(e) { if (e.target === modal) closeHighlight(); };
      document.body.appendChild(modal);
    }
    modal.innerHTML = '<div style="width:100%;max-width:900px;background:#111;border-radius:12px;padding:12px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h3 style="margin:0;font-size:15px;color:#fff;">' + title + '</h3>' +
      '<button onclick="closeHighlight()" style="background:#fff;border:0;border-radius:50%;width:32px;height:32px;font-size:16px;cursor:pointer;flex-shrink:0;margin-left:10px;">✕</button></div>' +
      '<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:8px;">' +
      '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div></div>';
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  };
  window.closeHighlight = function() { closeOverlay(); };
  html += `</div>`;
  html += `<p style="color:#888;font-size:12px;margin-top:15px;">${tr('⚠️ ဗီဒီယိုများသည် တရားဝင် YouTube ချန်နယ်များမှ ဖြစ်ပါသည်။', '⚠️ Videos are from official YouTube channels.')}</p>`;
  content.innerHTML = html;
  stamp();
  parseFB();
}
async function renderAnalyses() {
  let data = null;
  try { data = await getJSON('analyses.json'); } catch (e) { data = null; }
  const items = (data && data.analyses) || [];
  const shown = state.league === 'all' ? items : items.filter((a) => leagueIdOfName(a.league) === state.league);
  let html = `<h2 class="section-title">📝 ${tr('ပွဲပြီး သုံးသပ်ချက်များ', 'Match analysis')} (${leagueName()})</h2>`;
  if (data && data.updated) {
    let upd = data.updated;
    try { upd = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(data.updated)); } catch (e) {}
  }
  if (!shown.length) {
    html += `<div class="empty">${items.length ? tr('ရွေးထားတဲ့ လိဂ်အတွက် သုံးသပ်ချက် မရှိသေးပါ။', 'No analysis for this league yet.') : tr('သုံးသပ်ချက်တွေ မကြာမီ လာမယ်။', 'Analysis coming soon.')}</div>`;
  } else {
    html += shown.map((a) => {
      const aTitle = contentField(a, 'title_mm', ['title_en', 'en_title']);
      const body = esc(contentField(a, 'body_mm', ['body_en', 'en_body'])).replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>');
      const score = (a.home_score != null && a.away_score != null) ? `${a.home_score} - ${a.away_score}` : '';
      const searchText = ((a.title_mm || "") + " " + (a.home_mm || a.home || "") + " " + (a.away_mm || a.away || "") + " " + (a.league_mm || a.league || "") + " " + (a.body_mm || "")).toLowerCase();
      return `
      <article class="analysis-card" data-search="${esc(searchText)}">
        <h3 class="analysis-title">${esc(aTitle)}</h3>
        <div class="analysis-score">${esc(LANG === 'en' ? (a.home || a.home_mm || '') : (a.home_mm || a.home || ''))} <b>${esc(score)}</b> ${esc(LANG === 'en' ? (a.away || a.away_mm || '') : (a.away_mm || a.away || ''))}</div>
        <div class="analysis-meta">🏆 ${esc(LANG === 'en' ? (a.league || a.league_mm || '') : (a.league_mm || a.league || ''))}${a.date ? ' • ' + esc(a.date) : ''}</div>
        <div class="analysis-text"><p>${body}</p></div>
        ${socialButtons(a.id || '', aTitle)}
      </article>`;
    }).join('');
  }
  content.innerHTML = html;
  stamp();
  parseFB();
  loadAllSocial();
}

function mmTeamName(en) {
  if (!en) return '';
  if (LANG === 'en') return en;
  return TEAM_MM_BY_NAME[String(en).toLowerCase()] || en;
}

/* Translate ESPN key-event text into Burmese (fallback: original English). */
function mmEvent(k) {
  const txt = k.text || '';
  const parts = k.participants || [];
  const pidFor = (name) => {
    const p = parts.find((x) => x.athlete && x.athlete.displayName && x.athlete.displayName.toLowerCase() === name.toLowerCase());
    return p && p.athlete.id ? p.athlete.id : null;
  };
  const linkName = (name) => {
    const pid = pidFor(name);
    return pid ? `<button class="player-link" onclick="event.stopPropagation();openPlayerDetail('${esc(pid)}')">${esc(name)}</button>` : `<b>${esc(name)}</b>`;
  };
  let m;
  // Substitution: "Substitution, FC Porto. Oskar Pietuszewski replaces Pepê."
  m = txt.match(/^Substitution,\s*([^.]+)\.\s*(.+?)\s+replaces\s+(.+?)\.?$/);
  if (m) {
    return `<span class="ev-ic">🔄</span><span class="ev-txt">${tr('လူစားလဲခြင်း', 'Substitution')} • ${esc(mmTeamName(m[1].trim()))}: <b>${esc(m[3].trim())}</b> ${tr('အစား', 'replaces')} ${linkName(m[2].trim())}${tr(' ဝင်လာသည်', '')}</span>`;
  }
  // Goal: "Goal! Arsenal 0, Leeds United 1. James Justin (Leeds United) right footed shot ..."
  m = txt.match(/^Goal!\s*[^.]+\.\s*(.+?)\s+\(([^)]+)\)(.*)$/);
  if (m || k.scoringPlay) {
    const scorer = m ? m[1].trim() : txt;
    const team = m ? m[2].trim() : '';
    let method = '';
    if (/own goal/i.test(txt)) method = tr(' · ကိုယ့်ဂိုးကိုယ်သွင်း (OG)', ' · Own goal (OG)');
    else if (/penalty/i.test(txt)) method = tr(' · ပင်နယ်တီ', ' · Penalty');
    else if (/header/i.test(txt)) method = tr(' · ခေါင်းတိုက်', ' · Header');
    return `<span class="ev-ic">⚽</span><span class="ev-txt">${tr('ဂိုး', 'Goal')} — ${linkName(scorer)}${team ? ` (${esc(mmTeamName(team))})` : ''}${method}</span>`;
  }
  // Cards: "Bruno Fernandes (Manchester United) is shown the yellow card ..."
  m = txt.match(/^(.+?)\s+\(([^)]+)\)\s+is shown the (second yellow|yellow|red) card/i);
  if (m) {
    const red = /red|second yellow/i.test(m[3]);
    return `<span class="ev-ic">${red ? '🟥' : '🟨'}</span><span class="ev-txt">${red ? tr('အနီကတ်', 'Red card') : tr('အဝါကတ်', 'Yellow card')} — ${linkName(m[1].trim())} (${esc(mmTeamName(m[2].trim()))})</span>`;
  }
  if (/^First Half begins\.?$/i.test(txt)) return `<span class="ev-ic">🏁</span><span class="ev-txt">${tr('ပထမပိုင်း စတင်ပါပြီ', 'First half begins')}</span>`;
  if (/^Second Half begins\.?$/i.test(txt)) return `<span class="ev-ic">🏁</span><span class="ev-txt">${tr('ဒုတိယပိုင်း စတင်ပါပြီ', 'Second half begins')}</span>`;
  m = txt.match(/^(?:Second Half|Match) ends,?\s*(.*)$/i);
  if (m) return `<span class="ev-ic">🏁</span><span class="ev-txt">${tr('ပွဲပြီးဆုံးပါပြီ', 'Full time')}${m[1] ? ' — ' + esc(m[1]) : ''}</span>`;
  m = txt.match(/^Delay in match(?:\s*\(([^)]+)\))?/i);
  if (m) return `<span class="ev-ic">⏱</span><span class="ev-txt">${tr('ပွဲခဏ ရပ်နား', 'Match delayed')}${m[1] ? ' (' + esc(mmTeamName(m[1].trim())) + ')' : ''}</span>`;
  if (/^Delay over\./i.test(txt)) return `<span class="ev-ic">▶</span><span class="ev-txt">${tr('ပွဲ ပြန်စပါပြီ', 'Match resumes')}</span>`;
  const typeIcon = k.scoringPlay ? '⚽' : '•';
  return `<span class="ev-ic">${typeIcon}</span><span class="ev-txt">${esc(txt)}</span>`;
}

async function loadH2HFull(d, leagueId) {
  const slot = document.getElementById('fmH2HFull');
  if (!slot || !leagueId) return;
  try {
    const comp = (d.header && d.header.competitions && d.header.competitions[0]) || {};
    const comps = comp.competitors || [];
    const hm = comps.find((x) => x.homeAway === 'home') || {};
    const aw = comps.find((x) => x.homeAway === 'away') || {};
    const homeId = String((hm.team && hm.team.id) || ''), awayId = String((aw.team && aw.team.id) || '');
    if (!homeId || !awayId) return;
    const seasonYear = (d.header && d.header.season && d.header.season.year) || new Date().getFullYear();
    const seen = new Set();
    const series = (d.seasonseries || []).find((x) => x.type === 'head-to-head') || (d.seasonseries || [])[0];
    ((series && series.events) || []).forEach((ev) => seen.add(String(ev.id || '') + '|' + (ev.date || '').slice(0, 10)));
    const past = [];
    for (const yr of [seasonYear - 1, seasonYear - 2, seasonYear - 3]) {
      const sched = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${leagueId}/teams/${homeId}/schedule?season=${yr}`).catch(() => null);
      ((sched && sched.events) || []).forEach((e) => {
        const c = e.competitions && e.competitions[0];
        if (!c || !c.status || !c.status.type || c.status.type.state !== 'post') return;
        const cs = c.competitors || [];
        const ids = cs.map((x) => String(x.team && x.team.id));
        if (!ids.includes(homeId) || !ids.includes(awayId)) return;
        const key = String(e.id || '') + '|' + (e.date || '').slice(0, 10);
        if (seen.has(key)) return;
        seen.add(key);
        const hc = cs.find((x) => x.homeAway === 'home') || cs[0] || {};
        const ac = cs.find((x) => x.homeAway === 'away') || cs[1] || {};
        const hs = hc.score && hc.score.displayValue != null ? hc.score.displayValue : hc.score;
        const as2 = ac.score && ac.score.displayValue != null ? ac.score.displayValue : ac.score;
        past.push({ date: (e.date || '').slice(0, 10), hn: (hc.team && hc.team.displayName) || '', an: (ac.team && ac.team.displayName) || '',
          hid: (hc.team && hc.team.id) || '', aid: (ac.team && ac.team.id) || '', hs, as: as2 });
      });
    }
    if (!document.getElementById('fmH2HFull')) return;
    if (!past.length) {
      if (slot.querySelector('.fm-empty')) slot.innerHTML = '<div class="fm-empty">' + tr('ထိပ်တိုက်တွေ့ဆုံမှု မှတ်တမ်း မရှိပါ။', 'No head-to-head history.') + '</div>';
      return;
    }
    past.sort((a, b) => b.date.localeCompare(a.date));
    const crest = (id) => id ? `<img class="fm-h2h-crest fm-crest-tap" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onclick="event.stopPropagation();openTeamDetail('${esc(id)}')" onerror="this.style.display='none'">` : '';
    slot.innerHTML = `<div class="fm-h2h-more-title">🕐 ${tr('အရင်ရာသီများ တွေ့ဆုံမှု', 'Earlier meetings')} <small>(ESPN ${tr('လိဂ် ပွဲစဉ်', 'league schedule')})</small></div>`
      + past.slice(0, 12).map((r) => `<div class="fm-h2h-row"><span class="fm-h2h-date">${esc(r.date)}</span><span class="fm-h2h-match">${crest(r.hid)}${esc(r.hn)} <b>${esc(r.hs != null ? r.hs : '?')} - ${esc(r.as != null ? r.as : '?')}</b> ${esc(r.an)}${crest(r.aid)}</span></div>`).join('');
  } catch (e) {}
}
async function openMatchDetail(eventId) {
  const _seq = navPush();
  const bd = $('#modalBackdrop'), box = $('#modalBox');
  box.innerHTML = `<div class="loading">${tr('အသေးစိတ်ဆွဲနေသည်…', 'Loading details…')}</div>`;
  bd.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  const tryLeague = async (lg) => {
    const d = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/summary?event=${encodeURIComponent(eventId)}`);
    if (d && d.header && d.header.competitions && d.header.competitions.length) return d;
    throw new Error('no event');
  };
  try {
    const known = EVENT_LEAGUE[eventId] || (state.league !== 'all' ? state.league : null);
    let d = null, foundLeague = known;
    if (known) { try { d = await tryLeague(known); } catch (e) {} }
    if (!d) {
      for (const l of LEAGUES) {
        if (l.id === known) continue;
        try { d = await tryLeague(l.id); if (d) { foundLeague = l.id; break; } } catch (e) {}
      }
    }
    if (d && foundLeague) EVENT_LEAGUE[eventId] = foundLeague;
    if (!d) throw new Error('not found');
    if (_seq !== window._viewSeq) return;
    box.innerHTML = detailHtml(d); pinDetailHead(); armClockTicker(true); tickClocks(); loadXg(d); loadSofaExtras(d); loadH2HFull(d, foundLeague);
    clearInterval(window._fmDetailTimer);
    const comp0 = d.header && d.header.competitions && d.header.competitions[0];
    if (comp0 && comp0.status && comp0.status.type && comp0.status.type.state === 'in') {
      window._fmDetailTimer = setInterval(async () => {
        if (!overlayIsOpen() || document.hidden) return;
        try {
          const lg2 = EVENT_LEAGUE[eventId] || known;
          if (!lg2) return;
          JSON_CACHE.delete(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg2}/summary?event=${encodeURIComponent(eventId)}`);
          const d2 = await tryLeague(lg2);
          const active = box.querySelector('.fm-dtab.active');
          const activeLabel = active ? active.textContent : '';
          const y = box.scrollTop;
          box.innerHTML = detailHtml(d2); pinDetailHead(); tickClocks(); loadXg(d2); loadSofaExtras(d2); loadH2HFull(d2, lg2);
          box.querySelectorAll('.fm-dtab').forEach((b) => { if (b.textContent === activeLabel) fmDetailTab(b.getAttribute('onclick').match(/'([^']+)'/)[1], b); });
          box.scrollTop = y;
          const c2 = d2.header.competitions[0];
          if (!c2.status || !c2.status.type || c2.status.type.state !== 'in') clearInterval(window._fmDetailTimer);
        } catch (e) {}
      }, 30000);
    }
  } catch (e) {
    box.innerHTML = `<div class="error">${tr('အသေးစိတ် ဆွဲမရသေးပါ။', 'Could not load details.')}<br><button onclick="closeModal()">${tr('ပိတ်မယ်', 'Close')}</button></div>`;
  }
}
function closeModal() { navBack(); }

/* ---------- team detail modal ---------- */
const POS_MM = { GK: 'ဂိုးသမား', DF: 'နောက်တန်း', MF: 'ကွင်းလယ်', FW: 'တိုက်စစ်' };
const TROPHY_MM = {
  'Premier League': 'ပရီးမီးယားလိဂ်', 'La Liga': 'လာလီဂါ', 'Serie A': 'စီးရီးအေ',
  'Bundesliga': 'ဘွန်ဒက်စ်လီဂါ', 'Ligue 1': 'လီဂူး ၁', 'Eredivisie': 'အီရက်ဒီဗီစီ',
  'Primeira Liga': 'ပေါ်တူဂီလိဂ်', 'Champions League': 'ချန်ပီယံလိဂ်',
  'Europa League': 'ယူရိုပါလိဂ်', 'FA Cup': 'FA ဖလား', 'Copa del Rey': 'ကိုပါဒယ်ရေး',
  'Coppa Italia': 'ကိုပါအီတာလီယာ', 'DFB-Pokal': 'ဂျာမနီဖလား', 'Coupe de France': 'ပြင်သစ်ဖလား',
  'KNVB Cup': 'နယ်သာလန်ဖလား', 'Taca de Portugal': 'ပေါ်တူဂီဖလား',
};
/* ---------- squads (lazy-loaded: only when a team detail is opened) ---------- */
async function ensureSquads() {
  if (Object.keys(SQUADS).length) return;
  try { const s = await getJSON('squads.json'); if (s) SQUADS = s; } catch (e) {}
}
/* ---------- FotMob-style team page (2026-12-21) ---------- */
let TROPHIES_DATA = null;
async function ensureTrophies() {
  if (TROPHIES_DATA) return TROPHIES_DATA;
  try { TROPHIES_DATA = await getJSON('trophies.json'); } catch (e) { TROPHIES_DATA = {}; }
  return TROPHIES_DATA || {};
}
function tpTab(name, btn) {
  document.querySelectorAll('.tp-tab').forEach((b) => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.tp-panel').forEach((p) => { p.style.display = p.dataset.panel === name ? '' : 'none'; });
  const box = $('#modalBox'); if (box) box.scrollTop = 0;
  if (name === 'table') tpLoadTable();
}
window.tpTab = tpTab;
function tpPhoto(name, cls) {
  const sid = (typeof cachedSofaId === 'function') ? cachedSofaId(name) : null;
  if (sid) return `<img class="${cls || 'tp-photo'}" src="photos/${esc(sid)}.jpg" data-sofa-id="${esc(sid)}" alt="" loading="lazy" decoding="async" onerror="tpPhotoErr(this)">`;
  return `<span class="${cls || 'tp-photo'} tp-initials">${esc((name || '?').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase())}</span>`;
}
function tpPhotoErr(img) {
  if (!img.dataset.tried && img.dataset.sofaId) {
    img.dataset.tried = '1';
    img.src = 'https://img.sofascore.com/api/v1/player/' + img.dataset.sofaId + '/image';
    return;
  }
  const s = document.createElement('span');
  s.className = img.className + ' tp-initials'; s.textContent = '?';
  img.replaceWith(s);
}
window.tpPhotoErr = tpPhotoErr;
function tpEventRow(ctx, e) {
  const c = (e.competitions && e.competitions[0]) || {};
  const cs = c.competitors || [];
  const home = cs.find((x) => x.homeAway === 'home') || cs[0] || {};
  const away = cs.find((x) => x.homeAway === 'away') || cs[1] || {};
  const me = cs.find((x) => String(x.team && x.team.id) === String(ctx.tid)) || {};
  const op = cs.find((x) => String(x.team && x.team.id) !== String(ctx.tid)) || {};
  const st = c.status && c.status.type && c.status.type.state;
  const crest = (x) => {
    const t = x.team || {};
    return t.id ? `<img class="tp-crest fm-crest-tap" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(t.id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onclick="event.stopPropagation();openTeamDetail('${esc(t.id)}')" onerror="this.style.visibility='hidden'">` : '<span class="tp-crest"></span>';
  };
  const nm = (x) => {
    const t = x.team || {};
    if (String(t.id) === String(ctx.tid) && ctx.name) return ctx.name;
    const rec = TEAMS_MM[t.id];
    return LANG === 'en' ? (t.shortDisplayName || t.displayName || '') : ((rec && rec.mm) || t.shortDisplayName || t.displayName || '');
  };
  let center;
  if (st === 'post' && home.score && away.score) {
    const ms = Number(me.score && me.score.displayValue), os = Number(op.score && op.score.displayValue);
    const res = ms > os ? 'W' : ms < os ? 'L' : 'D';
    center = `<span class="tp-mid"><b>${esc(home.score.displayValue)} - ${esc(away.score.displayValue)}</b><span class="fd ${res === 'W' ? 'fd-w' : res === 'L' ? 'fd-l' : 'fd-d'}">${res}</span><small>${esc(fmtDateTime(e.date))}</small></span>`;
  } else if (st === 'in' && home.score && away.score) {
    center = `<span class="tp-mid"><b class="tp-live-score">${esc(home.score.displayValue)} - ${esc(away.score.displayValue)}</b><small class="tp-live-txt">● LIVE</small></span>`;
  } else {
    center = `<span class="tp-mid"><b class="tp-ko">${esc(fmKickTime(e.date))}</b><small>${esc(fmtDateTime(e.date))}</small></span>`;
  }
  const winH = st === 'post' && home.score && away.score && Number(home.score.displayValue) > Number(away.score.displayValue);
  const winA = st === 'post' && home.score && away.score && Number(away.score.displayValue) > Number(home.score.displayValue);
  return `<div class="tp-match-row" onclick="openMatchDetail('${esc(e.id)}')">
    <span class="tp-side tp-side-home${winH ? ' tp-win' : ''}"><span class="tp-side-name">${esc(nm(home))}</span>${crest(home)}</span>
    ${center}
    <span class="tp-side tp-side-away${winA ? ' tp-win' : ''}">${crest(away)}<span class="tp-side-name">${esc(nm(away))}</span></span>
  </div>`;
}
async function tpLoadTable() {
  const ctx = window._teamCtx; if (!ctx || ctx.tableLoaded) return;
  const el = document.getElementById('tpTableBody'); if (!el) return;
  ctx.tableLoaded = true;
  try {
    const d = await getJSON(`https://site.api.espn.com/apis/v2/sports/soccer/${ctx.lg}/standings`);
    const entries = (d.children && d.children[0] && d.children[0].standings && d.children[0].standings.entries) || [];
    const stat = (en, n) => { const s = (en.stats || []).find((x) => x.name === n); return s ? s.displayValue : ''; };
    el.innerHTML = `<table class="tp-table"><thead><tr><th>#</th><th>${tr('အသင်း', 'Team')}</th><th>${tr('ပွဲ', 'P')}</th><th>${tr('နိုင်', 'W')}</th><th>${tr('သရေ', 'D')}</th><th>${tr('ရှုံး', 'L')}</th><th>GD</th><th>${tr('မှတ်', 'Pts')}</th></tr></thead><tbody>` +
      entries.map((en, i) => {
        const t = en.team || {};
        const mine = String(t.id) === String(ctx.tid);
        return `<tr class="${mine ? 'tp-mine' : ''}" onclick="openTeamDetail('${esc(t.id)}')"><td>${i + 1}</td>
          <td class="tp-tname"><img class="tp-crest" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(t.id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">${esc(t.shortDisplayName || t.displayName || '')}</td>
          <td>${esc(stat(en, 'gamesPlayed'))}</td><td>${esc(stat(en, 'wins'))}</td><td>${esc(stat(en, 'ties'))}</td><td>${esc(stat(en, 'losses'))}</td>
          <td>${esc(stat(en, 'pointDifferential'))}</td><td><b>${esc(stat(en, 'points'))}</b></td></tr>`;
      }).join('') + '</tbody></table>';
  } catch (e) { el.innerHTML = `<div class="empty">${tr('အဆင့်ဇယား မရသေးပါ။', 'Table not available.')}</div>`; }
}
function tpNextMatch(ctx, e, tid, myName) {
  const c = (e.competitions && e.competitions[0]) || {};
  const cs = c.competitors || [];
  const home = cs.find((x) => x.homeAway === 'home') || cs[0] || {};
  const away = cs.find((x) => x.homeAway === 'away') || cs[1] || {};
  const side = (x) => {
    const t = x.team || {};
    const nm = String(t.id) === String(tid) ? myName : (t.shortDisplayName || t.displayName || '');
    return `<div class="tp-next-side"><img class="fm-crest-tap" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(t.id || '')}.png&w=64&h=64" alt="" loading="lazy" decoding="async" ${t.id ? `onclick="event.stopPropagation();openTeamDetail('${esc(t.id)}')"` : ''} onerror="this.style.visibility='hidden'"><span>${esc(nm)}</span></div>`;
  };
  const venue = (c.venue && (c.venue.fullName || (c.venue.address && c.venue.address.city))) || '';
  return `<div class="tp-next" onclick="openMatchDetail('${esc(e.id)}')">${side(home)}<div class="tp-next-mid"><b>VS</b><span>${esc(fmtDateTime(e.date))}</span>${venue ? `<small>🏟 ${esc(venue)}</small>` : ''}</div>${side(away)}</div>`;
}
function openTeamDetail(tid) {
  const _seq = navPush();
  const box = $('#modalBox');
  box.innerHTML = '<div class="loading">' + tr('အသင်းအချက်အလက် ဆွဲနေသည်…', 'Loading team…') + '</div>';
  $('#modalBackdrop').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  const mm = (TEAMS_MM[tid] && TEAMS_MM[tid].mm) || '';
  const en = (TEAMS_MM[tid] && TEAMS_MM[tid].en) || (SQUADS[tid] && SQUADS[tid].team) || '';
  const lg = TEAM_LEAGUE[(en || '').toLowerCase()] || (state.league !== 'all' ? state.league : 'eng.1');
  Promise.all([
    getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/teams/${tid}`).catch(() => null),
    getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/teams/${tid}/schedule`).catch(() => null),
    getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/teams/${tid}/schedule?fixture=true`).catch(() => null),
    fetchTeamForm(lg, tid).catch(() => []),
    getJSON('scorers.json').catch(() => null),
    getJSON('news.json').catch(() => null),
    getJSON('transfers.json').catch(() => null),
    loadStaticPhotos().catch(() => ({})),
    ensureTrophies(),
  ]).then(async ([teamInfo, sched, fixtures, form, scorers, siteNews, transfers]) => {
    await ensureSquads();
    if (_seq !== window._viewSeq) return;
    const results = ((sched && sched.events) || []).filter((e) => e.competitions && e.competitions[0] && e.competitions[0].status && e.competitions[0].status.type && e.competitions[0].status.type.state === 'post')
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    let lastXI = null;
    if (results.length) {
      try {
        const sum = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/summary?event=${results[0].id}`);
        const roster = ((sum && sum.rosters) || []).find((r) => String(r.team && r.team.id) === String(tid));
        if (roster) lastXI = { formation: roster.formation || '', players: (roster.roster || []).filter((p) => p.starter) };
      } catch (e) {}
    }
    if (_seq !== window._viewSeq) return;
    box.innerHTML = teamDetailHtml(tid, mm, en, [], { teamInfo, sched, fixtures, form, lg, scorers, siteNews, transfers, results, lastXI });
    box.scrollTop = 0;
  });
}
function teamDetailHtml(tid, mm, en, articles, extra) {
  const lgObj = LEAGUES.find((l) => l.id === extra.lg) || {};
  const team = (extra.teamInfo && extra.teamInfo.team) || {};
  const color = team.color ? '#' + team.color : '#0a7a3d';
  const name = LANG === 'en' ? (en || team.displayName || mm) : (mm || en || team.displayName || '');
  const ctx = { tid, lg: extra.lg, tableLoaded: false, name };
  window._teamCtx = ctx;
  const results = extra.results || [];
  const upcoming = ((extra.fixtures && extra.fixtures.events) || []).filter((e) => new Date(e.date) > Date.now())
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const split = teamSplit((extra.sched && extra.sched.events) || [], tid, null);
  const splitH = teamSplit((extra.sched && extra.sched.events) || [], tid, 'home');
  const splitA = teamSplit((extra.sched && extra.sched.events) || [], tid, 'away');
  const squad = (SQUADS[tid] && SQUADS[tid].players) || [];
  const info = TEAM_INFO[tid] || null;
  const mine = ((extra.scorers && extra.scorers.leagues && extra.scorers.leagues[extra.lg]) || []).filter((x) => x.team === mm);
  const mineA = ((extra.scorers && extra.scorers.assists && extra.scorers.assists[extra.lg]) || []).filter((x) => x.team === mm);
  const topCard = (x, icon, val, label) => `<div class="tp-top-card">${tpPhoto(x.player, 'tp-top-photo')}<div class="tp-top-name">${esc(x.player)}</div><div class="tp-top-stat">${icon} <b>${esc(val)}</b> <span>${label}</span></div></div>`;
  const topHtml = (mine.length || mineA.length) ? `<div class="tp-card"><h4>🎯 ${tr('ထိပ်ဆုံး ကစားသမားများ', 'Top players')}</h4><div class="tp-top-scroll">` +
    mine.slice(0, 5).map((x) => topCard(x, '⚽', x.goals, tr('ဂိုး', 'goals'))).join('') +
    mineA.slice(0, 5).map((x) => topCard(x, '🅰️', x.assists, tr('assist', 'assists'))).join('') + '</div></div>' : '';
  const seasonMini = split.p ? `<div class="tp-card"><h4>📊 ${tr('ရာသီ အကျဉ်း', 'Season summary')}</h4>
    <div class="team-stats-grid">
      <div><span>${tr('ပွဲ', 'Played')}</span><b>${split.p}</b></div>
      <div><span>${tr('နိုင်-သရေ-ရှုံး', 'W-D-L')}</span><b>${split.w}-${split.d}-${split.l}</b></div>
      <div><span>${tr('သွင်းဂိုး', 'GF')}</span><b>${split.gf}</b></div>
      <div><span>${tr('ပေးဂိုး', 'GA')}</span><b>${split.ga}</b></div>
      <div><span>${tr('ဂိုးမပေး', 'Clean sheets')}</span><b>${split.cs}</b></div>
      <div><span>${tr('မှတ်', 'Points')}</span><b>${split.pts}</b></div>
    </div></div>` : '';
  let xiHtml = '';
  if (extra.lastXI && extra.lastXI.players.length) {
    const groups = { G: [], D: [], M: [], F: [] };
    extra.lastXI.players.forEach((p) => {
      const pos = ((p.position && p.position.abbreviation) || '').toUpperCase();
      const key = pos.startsWith('G') ? 'G' : (pos.includes('B') || pos.startsWith('D') || pos.includes('CD')) ? 'D' : (pos.startsWith('F') || pos.includes('ST') || pos.includes('W')) ? 'F' : 'M';
      groups[key].push(p);
    });
    xiHtml = `<div class="tp-card"><h4>👥 ${tr('နောက်ဆုံး ပွဲထွက် ၁၁ ယောက်', 'Last starting XI')}${extra.lastXI.formation ? ' · ' + esc(extra.lastXI.formation) : ''}</h4>
      <div class="tp-pitch">${['F', 'M', 'D', 'G'].map((k) => `<div class="tp-pitch-row">${groups[k].map((p) => {
        const nm = (p.athlete && (p.athlete.shortName || p.athlete.displayName)) || '';
        return `<div class="tp-pitch-player">${tpPhoto(nm, 'tp-pitch-photo')}<span>${esc(nm.split(' ').slice(-1)[0] || nm)}</span></div>`;
      }).join('')}</div>`).join('')}</div></div>`;
  }
  const overview = `
    ${upcoming.length ? `<div class="tp-card tp-next-card"><h4>📅 ${tr('နောက်ပွဲ', 'Next match')}</h4>${tpNextMatch(ctx, upcoming[0], tid, name)}
      ${upcoming.length > 1 ? `<h4>${tr('နောက်လာမည့် ပွဲများ', 'Coming up')}</h4>${upcoming.slice(1, 4).map((e) => tpEventRow(ctx, e)).join('')}` : ''}</div>` : ''}
    ${results.length ? `<div class="tp-card"><h4>✅ ${tr('နောက်ဆုံး ၅ ပွဲ', 'Last 5')}</h4>
      ${extra.form && extra.form.length ? `<div class="team-form-row">${formDotsHtml(extra.form)}</div>` : ''}
      ${results.slice(0, 5).map((e) => tpEventRow(ctx, e)).join('')}</div>` : ''}
    ${teamFormGraphHtml((extra.sched && extra.sched.events) || [], tid)}${seasonMini}${xiHtml}${topHtml}
    ${info ? `<div class="tp-card"><h4>ℹ️ ${tr('အသင်း အချက်အလက်', 'Club info')}</h4><div class="team-info-grid">
      ${info.founded ? `<div><span>📅 ${tr('တည်ထောင်နှစ်', 'Founded')}</span><b>${esc(info.founded)}</b></div>` : ''}
      ${info.stadium ? `<div><span>🏟 ${tr('ကွင်း', 'Stadium')}</span><b>${esc(info.stadium)}</b></div>` : ''}
      ${info.city ? `<div><span>📍 ${tr('မြို့', 'City')}</span><b>${esc(info.city)}</b></div>` : ''}
    </div></div>` : ''}`;
  const newsItems = ((extra.siteNews && extra.siteNews.news) || []).filter((n) => {
    const t = ((n.title || '') + ' ' + (n.title_mm || '') + ' ' + (n.body || '')).toLowerCase();
    return (en && t.includes(en.toLowerCase())) || (mm && t.includes(mm));
  }).slice(0, 10);
  const newsPanel = newsItems.length ? newsItems.map((n) => `
    <div class="tp-news tp-card">${n.img || n.image ? `<img src="${esc(n.img || n.image)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
    <div><b>${esc(LANG === 'en' ? (n.title || n.title_mm || '') : (n.title_mm || n.title || ''))}</b>
    <span>${esc((LANG === 'en' ? (n.body || n.body_mm || '') : (n.body_mm || n.body || '')).slice(0, 140))}</span></div></div>`).join('')
    : `<div class="empty">${tr('အသင်းသတင်း မရှိသေးပါ။', 'No team news yet.')}</div>`;
  const matchesPanel = `
    ${upcoming.length ? `<div class="tp-card"><h4>📅 ${tr('နောက်ပွဲများ', 'Upcoming')}</h4>${upcoming.slice(0, 15).map((e) => tpEventRow(ctx, e)).join('')}</div>` : ''}
    ${results.length ? `<div class="tp-card"><h4>✅ ${tr('ရလဒ်များ', 'Results')}</h4>${results.slice(0, 20).map((e) => tpEventRow(ctx, e)).join('')}</div>` : ''}
    ${!upcoming.length && !results.length ? `<div class="empty">${tr('ပွဲစဉ် မရသေးပါ။', 'No matches available.')}</div>` : ''}`;
  const bar = (label, v, max) => `<div class="tp-bar-row"><span>${label}</span><div class="tp-bar"><i style="width:${max ? Math.round(v / max * 100) : 0}%"></i></div><b>${v}</b></div>`;
  const formGraph = teamFormGraphHtml((extra.sched && extra.sched.events) || [], tid);
  const statsPanel = split.p ? formGraph + `
    <div class="tp-card"><h4>🏠 ${tr('အိမ် / အဝေး', 'Home / Away')}</h4>
      ${bar(tr('အိမ် မှတ်', 'Home pts'), splitH.pts, Math.max(splitH.pts, splitA.pts, 1))}
      ${bar(tr('အဝေး မှတ်', 'Away pts'), splitA.pts, Math.max(splitH.pts, splitA.pts, 1))}
      <div class="team-stats-grid">
        <div><span>${tr('အိမ် W-D-L', 'Home W-D-L')}</span><b>${splitH.w}-${splitH.d}-${splitH.l}</b></div>
        <div><span>${tr('အဝေး W-D-L', 'Away W-D-L')}</span><b>${splitA.w}-${splitA.d}-${splitA.l}</b></div>
      </div></div>
    <div class="tp-card"><h4>⚽ ${tr('ဂိုးများ', 'Goals')}</h4>
      ${bar(tr('သွင်းဂိုး', 'Scored'), split.gf, Math.max(split.gf, split.ga, 1))}
      ${bar(tr('ပေးဂိုး', 'Conceded'), split.ga, Math.max(split.gf, split.ga, 1))}
      ${bar(tr('ဂိုးမပေးပွဲ', 'Clean sheets'), split.cs, Math.max(split.p, 1))}
      ${bar(tr('ဂိုးမသွင်းနိုင်ပွဲ', 'Failed to score'), split.fts, Math.max(split.p, 1))}
      <div class="team-stats-grid">
        <div><span>${tr('ပွဲတိုင်း သွင်း', 'Goals / match')}</span><b>${(split.gf / split.p).toFixed(2)}</b></div>
        <div><span>${tr('ပွဲတိုင်း ပေး', 'Conceded / match')}</span><b>${(split.ga / split.p).toFixed(2)}</b></div>
      </div></div>${topHtml}`
    : `<div class="empty">${tr('စာရင်းအင်း မရသေးပါ။', 'Stats not available.')}</div>`;
  const trItems = ((extra.transfers && extra.transfers.transfers) || []).filter((n) => {
    const t = ((n.title_mm || '') + ' ' + (n.title_en || '') + ' ' + (n.body_mm || '')).toLowerCase();
    return (en && t.includes(en.toLowerCase())) || (mm && t.includes(mm));
  }).slice(0, 10);
  const transfersPanel = trItems.length ? trItems.map((n) => `
    <div class="tp-news tp-card"><div><b>${esc(LANG === 'en' ? (n.title_en || n.title_mm || '') : (n.title_mm || n.title_en || ''))}</b>${transferFeeHtml(n)}
    <span>${esc((n.body_mm || '').slice(0, 160))}</span><small>${esc(n.source || '')}</small></div></div>`).join('')
    : `<div class="empty">${tr('အပြောင်းအရွှေ့ သတင်း မရှိသေးပါ။', 'No transfer news yet.')}</div>`;
  let squadPanel = '';
  if (squad.length) {
    const groups = { GK: [], DF: [], MF: [], FW: [] };
    squad.forEach((p) => { (groups[p.pos] || groups.MF).push(p); });
    squadPanel = Object.keys(groups).map((pos) => {
      if (!groups[pos].length) return '';
      const label = LANG === 'en' ? ({ GK: 'Goalkeepers', DF: 'Defenders', MF: 'Midfielders', FW: 'Forwards' }[pos] || pos) : (POS_MM[pos] || pos);
      return `<div class="tp-card tp-squad-card"><h4><span class="tp-pos-dot tp-pos-${pos.toLowerCase()}"></span>${esc(label)} <span class="tp-count">${groups[pos].length}</span></h4>` + groups[pos].map((p) =>
        `<div class="tp-row tp-squad-row"><span class="tp-squad-ava">${tpPhoto(p.name, 'tp-photo tp-squad-photo')}<span class="tp-squad-num">${esc(p.n || '–')}</span></span><span class="tp-op"><b>${esc(p.name)}</b><small>${esc(pos)}${p.nat ? ' · ' + esc(p.nat) : ''}</small></span></div>`).join('') + '</div>';
    }).join('');
  } else squadPanel = `<div class="empty">${tr('လူစာရင်း မရသေးပါ။', 'Squad not available.')}</div>`;
  const trophyKey = Object.keys(TROPHIES_DATA || {}).find((k) => xgNorm(k) === xgNorm(en || '') || teamCanon(k) === teamCanon(en || ''));
  const trophyData = trophyKey ? TROPHIES_DATA[trophyKey] : null;
  let trophiesPanel = '';
  if (trophyData && trophyData.competitions && trophyData.competitions.length) {
    const totalTitles = trophyData.competitions.reduce((a, c) => a + (Number(c.winner) || 0), 0);
    trophiesPanel = `<div class="tp-trophy-hero"><div class="tp-trophy-big">🏆</div><div><b>${totalTitles}</b><span>${tr('ဖလား စုစုပေါင်း', 'total titles')}</span></div></div>` +
    trophyData.competitions.map((c) => `
      <div class="tp-card tp-trophy-card"><div class="tp-trophy-head"><span class="tp-trophy-ico">🏆</span><h4>${esc(LANG === 'en' ? c.name : (c.name_mm || c.name))}</h4><span class="tp-trophy-count">${esc(c.winner)}</span></div>
      <div class="tp-row"><span class="tp-op">🥇 ${tr('ချန်ပီယံ', 'Winner')}</span><b>${esc(c.winner)} ${tr('ကြိမ်', 'times')}</b></div>
      ${c.winnerYears && c.winnerYears.length ? `<div class="tp-years">${c.winnerYears.map((y) => `<span class="tp-year-chip">${esc(y)}</span>`).join('')}</div>` : ''}
      <div class="tp-row"><span class="tp-op">🥈 ${tr('ဒုတိယ', 'Runner-up')}</span><b>${esc(c.runnerup)} ${tr('ကြိမ်', 'times')}</b></div>
      ${c.runnerupYears && c.runnerupYears.length ? `<div class="tp-years tp-years-dim">${c.runnerupYears.map((y) => `<span class="tp-year-chip">${esc(y)}</span>`).join('')}</div>` : ''}
      </div>`).join('');
  } else if (info && info.trophies && info.trophies.length) {
    trophiesPanel = `<div class="tp-card">` + info.trophies.filter((t) => Number(t.c) > 0).map((t) =>
      `<div class="tp-row"><span class="tp-op">🏆 ${esc(LANG === 'en' ? t.t : (TROPHY_MM[t.t] || t.t))}</span><b>${esc(t.c)}</b></div>`).join('') + '</div>';
  } else trophiesPanel = `<div class="empty">${tr('ဖလား အချက်အလက် မရသေးပါ။', 'Trophy data not available yet.')}</div>`;
  const tabs = [
    ['overview', tr('အကျဉ်း', 'Overview')], ['news', tr('သတင်း', 'News')],
    ['matches', tr('ပွဲများ', 'Matches')], ['table', tr('အဆင့်', 'Table')],
    ['stats', tr('စာရင်း', 'Stats')], ['transfers', tr('အပြောင်းအရွှေ့', 'Transfers')],
    ['squad', tr('လူစာရင်း', 'Squad')], ['trophies', tr('ဖလား', 'Trophies')],
  ];
  const panels = { overview, news: newsPanel, matches: matchesPanel, table: '<div class="tp-card tp-table-card"><div id="tpTableBody"><div class="loading">' + tr('ဆွဲနေသည်…', 'Loading…') + '</div></div></div>', stats: statsPanel, transfers: transfersPanel, squad: squadPanel, trophies: trophiesPanel };
  return `
  <div class="tp-head" style="background:linear-gradient(120deg, ${esc(color)} 0%, #111827 92%)">
    <img class="tp-head-watermark" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(tid)}.png&w=256&h=256" decoding="async" alt="" onerror="this.style.display='none'">
    <div class="tp-head-row">
      <button class="tp-back" onclick="closeModal()" aria-label="Back">←</button>
      <img class="tp-head-crest" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(tid)}.png&w=160&h=160" decoding="async" alt="" onerror="this.style.display='none'">
      <div class="tp-head-info"><div class="tp-head-name">${esc(name)}</div>
        <div class="tp-head-sub">${esc(lgObj.icon || '')} ${esc(LANG === 'en' ? (lgObj.country || '') : (lgObj.countryMm || ''))} · ${esc(LANG === 'en' ? (lgObj.name || '') : (lgObj.mm || ''))}</div>
      </div>
      <button class="follow-btn${isFollowed(tid) ? ' following' : ''}" onclick="toggleFollow('${esc(tid)}');openTeamDetail('${esc(tid)}')">${isFollowed(tid) ? '⭐' : '☆'} ${tr('Follow', 'Follow')}</button>
    </div>
    ${split.p ? `<div class="tp-head-chips"><span>${split.w}W · ${split.d}D · ${split.l}L</span><span>⚽ ${split.gf}</span><span>${split.pts} ${tr('မှတ်', 'pts')}</span></div>` : ''}
  </div>
  <div class="tp-tabs">${tabs.map(([k, label], i) => `<button class="tp-tab${i === 0 ? ' active' : ''}" onclick="tpTab('${k}', this)">${esc(label)}</button>`).join('')}</div>
  ${tabs.map(([k], i) => `<div class="tp-panel" data-panel="${k}"${i === 0 ? '' : ' style="display:none"'}>${panels[k]}</div>`).join('')}`;
}
window.openTeamDetail = openTeamDetail;

/* ---------- FotMob-style match detail (2026-12-21) ---------- */
function fmDetailTab(name, btn) {
  document.querySelectorAll('.fm-dtab').forEach((b) => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.fm-dpanel').forEach((p) => { p.style.display = p.dataset.panel === name ? '' : 'none'; });
  const box = $('#modalBox');
  if (box) box.scrollTop = 0;
}
window.fmDetailTab = fmDetailTab;

/* Swipe left/right on detail content to move between tabs (Zaw 2026-12-21):
   match Facts->Commentary->Lineup->Table->Stats->H2H, same for team/league.
   Vertical scroll and inner horizontal scrollers (tables, card rows) keep
   their own gestures; tab-bar taps are untouched. */
(function installDetailSwipe() {
  if (window.__kzzDetailSwipe) return;
  window.__kzzDetailSwipe = true;
  const box = document.getElementById('modalBox');
  if (!box) return;
  const GROUPS = [
    { panel: '.fm-dpanel', tab: '.fm-dtab' },
    { panel: '.tp-panel', tab: '.tp-tab' },
    { panel: '.lg-body', tab: '.lg-tab' },
  ];
  let st = null;
  let suppressClickUntil = 0;
  function groupFor(target) {
    for (const g of GROUPS) {
      const panel = target.closest ? target.closest(g.panel) : null;
      if (panel) return { g, panel };
    }
    return null;
  }
  function inHScroller(target, panel) {
    let el = target;
    while (el && el !== panel) {
      if (el.scrollWidth > el.clientWidth + 4) {
        const ox = getComputedStyle(el).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
      }
      el = el.parentElement;
    }
    return false;
  }
  box.addEventListener('touchstart', (e) => {
    st = null;
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    if (t.clientX < 20 || t.clientX > window.innerWidth - 20) return;
    const target = e.target;
    if (!target.closest) return;
    if (target.closest('input, textarea, select, iframe, video')) return;
    const found = groupFor(target);
    if (!found) return;
    if (inHScroller(target, found.panel)) return;
    st = { x: t.clientX, y: t.clientY, time: Date.now(), g: found.g, panel: found.panel, lock: '' };
  }, { passive: true });
  box.addEventListener('touchmove', (e) => {
    if (!st || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - st.x;
    const dy = e.touches[0].clientY - st.y;
    if (!st.lock) {
      if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { st = null; return; }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.3) st.lock = 'h';
      else return;
    }
    if (st.lock === 'h') {
      e.preventDefault();
      if (st.panel) {
        const shift = Math.max(-90, Math.min(90, dx * 0.55));
        st.panel.style.transition = 'none';
        st.panel.style.transform = 'translateX(' + shift + 'px)';
      }
    }
  }, { passive: false });
  function endSwipe(e) {
    if (!st) return;
    const cur = st;
    st = null;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - cur.x;
    const dy = t.clientY - cur.y;
    const dt = Date.now() - cur.time;
    if (cur.panel) { cur.panel.style.transition = 'transform .16s ease-out'; cur.panel.style.transform = ''; }
    if (dt > 700) return;
    const flick = Math.abs(dx) > 24 && dt < 260;
    if ((Math.abs(dx) < 40 && !flick) || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    const tabs = Array.from(box.querySelectorAll(cur.g.tab));
    const idx = tabs.findIndex((b) => b.classList.contains('active'));
    if (idx < 0) return;
    const next = idx + (dx < 0 ? 1 : -1);
    if (next < 0 || next >= tabs.length) return;
    tabs[next].click();
    suppressClickUntil = Date.now() + 400;
    const bar = tabs[next].parentElement;
    if (bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: tabs[next].offsetLeft - (bar.clientWidth - tabs[next].clientWidth) / 2, behavior: 'smooth' });
    }
    const panel = box.querySelector(cur.g.panel + ':not([style*="display: none"]):not([style*="display:none"])') || box.querySelector(cur.g.panel);
    if (panel) {
      panel.classList.remove('kzz-swipe-in-left', 'kzz-swipe-in-right');
      void panel.offsetWidth;
      panel.classList.add(dx < 0 ? 'kzz-swipe-in-left' : 'kzz-swipe-in-right');
    }
  }
  box.addEventListener('touchend', endSwipe, { passive: true });
  box.addEventListener('touchcancel', () => { if (st && st.panel) { st.panel.style.transition = 'transform .16s ease-out'; st.panel.style.transform = ''; } st = null; }, { passive: true });
  box.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); }
  }, true);
})();

function pinDetailHead() {
  requestAnimationFrame(() => {
    const head = document.querySelector('.fm-detail-head');
    const top = document.querySelector('.fm-detail-top');
    if (head && top) document.documentElement.style.setProperty('--fm-head-h', (top.offsetHeight + head.offsetHeight) + 'px');
  });
}
window.pinDetailHead = pinDetailHead;
function detailHtml(d) {
  const h = d.header || {};
  const comp = (h.competitions && h.competitions[0]) || {};
  const comps = comp.competitors || [];
  const side = (ha) => comps.find((x) => x.homeAway === ha) || {};
  const hm = side('home'), aw = side('away');
  const tOf = (x) => x.team || {};
  const nm = (x) => { const t = tOf(x); const rec = t.id && TEAMS_MM[t.id]; return teamLabel(rec, t.shortDisplayName || t.displayName || ''); };
  const logoOf = (x) => { const t = tOf(x); return t.logo || (t.logos && t.logos[0] && t.logos[0].href) || ''; };
  const st = comp.status || {};
  const stateName = (st.type && st.type.state) || 'pre';
  const statusTxt = stateName === 'in' ? (st.displayClock || 'LIVE') : stateName === 'post' ? 'FT' : fmtDateTime(comp.date);
  let statusHtml = esc(statusTxt);
  if (stateName === 'in' && !/HALFTIME/i.test((st.type && st.type.name) || '') && (st.displayClock || '').toUpperCase() !== 'HT') {
    const a = anchorClock({ id: h.id || comp.id || '', state: 'in', clockSec: (typeof st.clock === 'number' && st.clock > 0 ? st.clock : (() => { const mm = String(st.displayClock || '').match(/(\d+)(?:\+(\d+))?/); return mm ? Math.max(0, parseInt(mm[1], 10) + parseInt(mm[2] || '0', 10) - 1) * 60 : 0; })()), period: st.period || 0, date: comp.date, clock: st.displayClock || '', statusName: (st.type && st.type.name) || '' });
    statusHtml = `<span class="match-clock" data-sec="${a.base}" data-period="${st.period || 0}" data-t0="${a.t0}">⏱ ${fmtClock(a.base + (Date.now() - a.t0) / 1000, st.period || 0)}</span>`;
  }
  const gi = d.gameInfo || {};
  const venue = gi.venue ? `${gi.venue.fullName || ''}${gi.venue.address && gi.venue.address.city ? ' • ' + gi.venue.address.city : ''}` : '';
  const homeId = String(tOf(hm).id || ''), awayId = String(tOf(aw).id || '');
  const formOf = (tid) => {
    const lf = (d.lastFiveGames || []).find((x) => String((x.team || {}).id) === tid);
    if (!lf || !lf.events) return [];
    return lf.events.slice().sort((a, b) => new Date(a.gameDate) - new Date(b.gameDate)).map((e) => e.gameResult).filter((r) => ['W', 'D', 'L'].includes(r));
  };

  const kevAll = (d.keyEvents || []).slice();
  const seenEv = new Set();
  const kev = kevAll.filter((k) => {
    const ty = (k.type && k.type.type) || '';
    const key = ((k.clock && k.clock.displayValue) || '') + '|' + ty + '|' + (k.text || '');
    if (seenEv.has(key)) return false;
    seenEv.add(key);
    return true;
  });
  const isGoal = (k) => /goal|penalty---scored/.test((k.type && k.type.type) || '') && k.scoringPlay !== false;
  const goalsOf = (tid) => kev.filter((k) => isGoal(k) && String((k.team || {}).id || '') === tid);
  const scorerLines = (tid) => goalsOf(tid).map((k) => {
    const p = (k.participants && k.participants[0] && k.participants[0].athlete) || {};
    const ast = (k.participants && k.participants[1] && k.participants[1].athlete) || {};
    const pen = /penalty/.test((k.type && k.type.type) || '') ? ' (P)' : /own/.test((k.type && k.type.type) || '') ? ' (OG)' : '';
    const shortNm = (n) => { const w = String(n || '').trim().split(/\s+/); return w.length > 1 ? w.slice(-1)[0] : (w[0] || ''); };
    return `<div class="fm-scorer">⚽ ${esc(shortNm(p.displayName))} ${esc((k.clock && k.clock.displayValue) || '')}${pen}${ast.displayName ? ` <small>(${esc(shortNm(ast.displayName))})</small>` : ''}</div>`;
  }).join('');

  let factsHtml = '';
  let runH = 0, runA = 0;
  const factRows = [];
  kev.forEach((k) => {
    const ty = (k.type && k.type.type) || '';
    const clk = (k.clock && k.clock.displayValue) || '';
    const tid = String((k.team || {}).id || '');
    const parts = k.participants || [];
    const p0 = (parts[0] && parts[0].athlete && parts[0].athlete.displayName) || '';
    const p1 = (parts[1] && parts[1].athlete && parts[1].athlete.displayName) || '';
    if (ty === 'halftime') {
      factRows.push(`<div class="fm-fact-divider"><span>HT</span><b>${runH} - ${runA}</b></div>`);
      return;
    }
    if (isGoal(k)) {
      if (tid === homeId) runH++; else if (tid === awayId) runA++;
      const pen = /penalty/.test(ty) ? tr(' (ပင်နယ်တီ)', ' (Pen)') : /own/.test(ty) ? ' (OG)' : '';
      factRows.push(`<div class="fm-fact ${tid === awayId ? 'fm-fact-away' : 'fm-fact-home'}"><span class="fm-fact-min">${esc(clk)}</span><span class="fm-fact-ic">⚽</span><span class="fm-fact-txt"><b>${esc(p0)}</b>${pen}${p1 ? `<small>Assist: ${esc(p1)}</small>` : ''}</span><span class="fm-fact-score">(${runH} - ${runA})</span></div>`);
      return;
    }
    if (ty === 'yellow-card' || ty === 'red-card') {
      factRows.push(`<div class="fm-fact ${tid === awayId ? 'fm-fact-away' : 'fm-fact-home'}"><span class="fm-fact-min">${esc(clk)}</span><span class="fm-fact-ic"><span class="fm-cardicon ${ty === 'red-card' ? 'fm-red' : 'fm-yellow'}"></span></span><span class="fm-fact-txt"><b>${esc(p0)}</b><small>${ty === 'red-card' ? tr('အနီကတ်', 'Red card') : tr('အဝါကတ်', 'Yellow card')}</small></span></div>`);
      return;
    }
    if (ty === 'substitution') {
      factRows.push(`<div class="fm-fact ${tid === awayId ? 'fm-fact-away' : 'fm-fact-home'}"><span class="fm-fact-min">${esc(clk)}</span><span class="fm-fact-ic">🔁</span><span class="fm-fact-txt"><span class="fm-sub-in">▲ ${esc(p0)}</span><small class="fm-sub-out">▼ ${esc(p1)}</small></span></div>`);
      return;
    }
    if (/var|video-review/.test(ty)) {
      factRows.push(`<div class="fm-fact ${tid === awayId ? 'fm-fact-away' : 'fm-fact-home'}"><span class="fm-fact-min">${esc(clk)}</span><span class="fm-fact-ic">📺</span><span class="fm-fact-txt"><b>VAR</b><small>${esc(k.text || '')}</small></span></div>`);
      return;
    }
    if (/second-yellow|yellow-red/.test(ty)) {
      factRows.push(`<div class="fm-fact ${tid === awayId ? 'fm-fact-away' : 'fm-fact-home'}"><span class="fm-fact-min">${esc(clk)}</span><span class="fm-fact-ic"><span class="fm-cardicon fm-yellow"></span><span class="fm-cardicon fm-red"></span></span><span class="fm-fact-txt"><b>${esc(p0)}</b><small>${tr('အဝါနှစ်ခါ = အနီကတ်', 'Second yellow = red card')}</small></span></div>`);
      return;
    }
    if (/penalty---(missed|saved)/.test(ty)) {
      factRows.push(`<div class="fm-fact"><span class="fm-fact-min">${esc(clk)}</span><span class="fm-fact-ic">❌</span><span class="fm-fact-txt"><b>${esc(p0)}</b><small>${tr('ပင်နယ်တီ လွဲချော်', 'Penalty missed')}</small></span></div>`);
    }
  });
  if (stateName === 'post') factRows.push(`<div class="fm-fact-divider"><span>FT</span><b>${esc(hm.score != null ? hm.score : runH)} - ${esc(aw.score != null ? aw.score : runA)}</b></div>`);
  factsHtml = factRows.length ? factRows.join('') : '<div class="fm-empty">' + tr('အဖြစ်အပျက်မှတ်တမ်း မရှိသေးပါ။', 'No match events yet.') + '</div>';
  const officials = (gi.officials || comp.officials || []).map((o) => o.displayName || o.fullName || (o.athlete && o.athlete.displayName)).filter(Boolean);
  if (venue || gi.attendance || officials.length) {
    factsHtml += `<div class="fm-venue fm-match-info">`
      + (venue ? `🏟 ${esc(venue)}` : '')
      + (gi.attendance ? `${venue ? ' • ' : ''}👥 ${tr('ပရိသတ်', 'Attendance')} ${Number(gi.attendance).toLocaleString()}` : '')
      + (officials.length ? ` • 🧑‍⚖️ ${tr('ဒိုင်', 'Referee')} ${esc(officials.join(', '))}` : '<span id="fmRefSlot"></span>')
      + `</div>`;
  } else {
    factsHtml += `<div class="fm-venue fm-match-info"><span id="fmRefSlot"></span></div>`;
  }
  const tvNames = [...new Set((d.broadcasts || []).map((b) => b.media && b.media.name).filter(Boolean))];
  if (tvNames.length) factsHtml += `<div class="fm-venue">📺 ${esc(tvNames.join(' • '))}</div>`;
  const odds0 = (d.odds || [])[0] || (d.pickcenter || [])[0];
  if (odds0 && odds0.homeTeamOdds && odds0.awayTeamOdds) {
    const ml = (v) => (v == null ? '–' : (Number(v) > 0 ? '+' + Number(v) : String(Number(v))));
    const prov = (odds0.provider && odds0.provider.name) || 'ESPN';
    factsHtml += `<div class="fm-odds"><div class="fm-odds-title">🎲 ${tr('အလောင်းအစား နှုန်း', 'Odds')} <small>(${esc(prov)})</small></div>
      <div class="fm-odds-row"><span><b>${ml(odds0.homeTeamOdds.moneyLine)}</b><small>${esc(nm(hm))}</small></span><span><b>${ml(odds0.drawOdds && odds0.drawOdds.moneyLine)}</b><small>${tr('သရေ', 'Draw')}</small></span><span><b>${ml(odds0.awayTeamOdds.moneyLine)}</b><small>${esc(nm(aw))}</small></span></div>
      ${odds0.overUnder ? `<div class="fm-odds-ou">O/U ${esc(odds0.overUnder)}: ${tr('အပေါ်', 'Over')} ${ml(odds0.overOdds)} • ${tr('အောက်', 'Under')} ${ml(odds0.underOdds)}</div>` : ''}</div>`;
  }
  if (stateName !== 'pre') factsHtml += '<div id="fmSofaFacts"></div>';

  const commentary = (d.commentary || []).filter((c) => (c.text || '').trim());
  let commHtml = '';
  if (commentary.length) {
    commHtml = commentary.slice().reverse().map((c) => {
      const t = (c.time && c.time.displayValue) || '';
      const ic = /^Goal!/i.test(c.text) ? '⚽' : /yellow card/i.test(c.text) ? '🟨' : /red card/i.test(c.text) ? '🟥' : /^Substitution/i.test(c.text) ? '🔁' : /penalty/i.test(c.text) ? '🎯' : '•';
      return `<div class="fm-comm"><span class="fm-fact-min">${esc(t)}</span><span class="fm-comm-ic">${ic}</span><span class="fm-comm-txt">${esc(c.text)}</span></div>`;
    }).join('');
  }

  const rosters = d.rosters || [];
  const rosterOf = (tid) => rosters.find((r) => String((r.team || {}).id) === tid);
  const posRank = (abbr) => {
    const a = (abbr || '').toUpperCase();
    if (a === 'G' || a === 'GK') return 0;
    if (/^(LB|RB|CD|CB|WB|DF)/.test(a)) return 1;
    if (/^DM/.test(a)) return 2;
    if (/^(LM|RM|CM|MF|M$)/.test(a)) return 3;
    if (/^AM/.test(a)) return 4;
    return 5;
  };
  const posSide = (abbr) => {
    const a = (abbr || '').toUpperCase();
    if (/^L|-L$/.test(a)) return 0;
    if (/^R|-R$/.test(a)) return 2;
    return 1;
  };
  const pitchHtml = (r, fallback) => {
    if (!r || !(r.roster || []).length) return `<div class="fm-lineup-team"><div class="fm-lineup-title">${esc(fallback)}</div><div class="fm-empty">${tr('လူစာရင်း မထွက်သေးပါ။', 'Lineup not out yet.')}</div></div>`;
    const t = r.team || {};
    const rec = t.id && TEAMS_MM[t.id];
    const tnm = teamLabel(rec, t.shortDisplayName || t.displayName || fallback);
    const starters = (r.roster || []).filter((p) => p.starter).slice()
      .sort((a, b) => posRank(a.position && a.position.abbreviation) - posRank(b.position && b.position.abbreviation)
        || posSide(a.position && a.position.abbreviation) - posSide(b.position && b.position.abbreviation));
    const bench = (r.roster || []).filter((p) => !p.starter);
    const form = (r.formation || '').split('-').map((n) => parseInt(n, 10)).filter((n) => n > 0);
    const rowsCount = form.length && form.reduce((a, b) => a + b, 0) === starters.length - 1 ? [1].concat(form) : null;
    let pitch = '';
    if (rowsCount && starters.length >= 11) {
      const chunks = [];
      let pos = 0;
      rowsCount.forEach((count) => { chunks.push(starters.slice(pos, pos + count)); pos += count; });
      pitch = `<div class="fm-pitch">${chunks.slice().reverse().map((row) =>
        `<div class="fm-pitch-row">${row.map((p) => {
          const a = p.athlete || {};
          const last = (a.displayName || '').split(' ').slice(-1)[0] || a.displayName || '';
          const ps = {}; (p.stats || []).forEach((x) => { ps[x.name] = Number(x.displayValue) || 0; });
          const pIcons = `${ps.totalGoals ? '⚽'.repeat(Math.min(ps.totalGoals, 3)) : ''}${ps.yellowCards ? '🟨' : ''}${ps.redCards ? '🟥' : ''}${p.subbedOut ? '▼' : ''}`;
          const ucol = (r.uniform && r.uniform.color) ? '#' + r.uniform.color : '';
          return `<div class="fm-player"><span class="fm-player-dot" ${ucol ? `style="background:${esc(ucol)}"` : ''}><span class="fm-dot-j">${esc(playerInitials(a.displayName))}</span>${photoImg('fm-player-photo', a.displayName)}<span class="fm-dot-badge">${esc(p.jersey != null ? p.jersey : '')}</span></span><span class="fm-player-name">${esc(last)}${pIcons ? `<small class="fm-p-icons">${pIcons}</small>` : ''}</span><span class="fm-p-rating" data-player="${esc(a.displayName || '')}"></span></div>`;
        }).join('')}</div>`).join('')}</div>`;
    }
    const listRows = starters.map((p) => {
      const a = p.athlete || {};
      const pid = a.id || '';
      const nameHtml = pid ? `<button class="player-link" onclick="event.stopPropagation();openPlayerDetail('${esc(pid)}')">${esc(a.displayName || '')}</button>` : esc(a.displayName || '');
      const ps = {}; (p.stats || []).forEach((x) => { ps[x.name] = Number(x.displayValue) || 0; });
      const pIcons = `${ps.totalGoals ? '⚽'.repeat(Math.min(ps.totalGoals, 3)) : ''}${ps.goalAssists ? '🅰️' : ''}${ps.yellowCards ? '🟨' : ''}${ps.redCards ? '🟥' : ''}${p.subbedOut ? '▼' : ''}`;
      return `<div class="fm-lu-row"><span class="fm-lu-j">${esc(p.jersey != null ? p.jersey : '')}</span><span class="fm-lu-ava"><span class="fm-lu-ini">${esc(playerInitials(a.displayName))}</span>${photoImg('fm-lu-photo', a.displayName)}</span><span class="fm-lu-n">${nameHtml}${pIcons ? ` <small class="fm-p-icons">${pIcons}</small>` : ''}</span><span class="fm-p-rating" data-player="${esc(a.displayName || '')}"></span><span class="fm-lu-pos">${esc((p.position && p.position.abbreviation) || '')}</span></div>`;
    }).join('');
    const benchRows = bench.map((p) => {
      const a = p.athlete || {};
      const pid = a.id || '';
      const ps = {}; (p.stats || []).forEach((x) => { ps[x.name] = Number(x.displayValue) || 0; });
      const pIcons = `${p.subbedIn ? '▲ ' : ''}${ps.totalGoals ? '⚽'.repeat(Math.min(ps.totalGoals, 3)) : ''}${ps.yellowCards ? '🟨' : ''}${ps.redCards ? '🟥' : ''}`;
      const nameHtml = pid ? `<button class="player-link" onclick="event.stopPropagation();openPlayerDetail('${esc(pid)}')">${esc(a.displayName || '')}</button>` : esc(a.displayName || '');
      return `<div class="fm-lu-row fm-bench"><span class="fm-lu-j">${esc(p.jersey != null ? p.jersey : '')}</span><span class="fm-lu-ava"><span class="fm-lu-ini">${esc(playerInitials(a.displayName))}</span>${photoImg('fm-lu-photo', a.displayName)}</span><span class="fm-lu-n">${nameHtml}${pIcons ? ` <small class="fm-p-icons">${pIcons}</small>` : ''}</span><span class="fm-p-rating" data-player="${esc(a.displayName || '')}"></span><span class="fm-lu-pos">${esc((p.position && p.position.abbreviation) || '')}</span></div>`;
    }).join('');
    return `<div class="fm-lineup-team">
      <div class="fm-lineup-title">${esc(tnm)}${r.formation ? ` <span class="fm-form">${esc(r.formation)}</span>` : ''}<span class="fm-team-rating" data-team="${esc(tnm)}"></span></div>
      <div class="fm-coach" data-coach="${esc(tnm)}"></div>
      ${pitch}
      <div class="fm-lu-list">${listRows}</div>
      ${benchRows ? `<div class="fm-lu-sec">${tr('အရံခုံ', 'Bench')}</div><div class="fm-lu-list">${benchRows}</div>` : ''}
    </div>`;
  };
  const lineupHtml = pitchHtml(rosterOf(homeId), nm(hm)) + pitchHtml(rosterOf(awayId), nm(aw));

  let tableHtml = '';
  const groups = (d.standings && d.standings.groups) || [];
  const entries = (groups[0] && groups[0].standings && groups[0].standings.entries) || [];
  if (entries.length) {
    const stat = (e, n) => { const s = (e.stats || []).find((x) => x.name === n); return s ? s.displayValue : '–'; };
    tableHtml = `<div class="fm-table-title">${esc((d.standings && d.standings.header) || tr('အဆင့်ဇယား', 'Standings'))}</div>
    <div class="fm-table-wrap"><table class="fm-table"><thead><tr><th>#</th><th class="fm-tl">${tr('အသင်း', 'Team')}</th><th>${tr('ပွဲ', 'P')}</th><th>${tr('နိုင်', 'W')}</th><th>${tr('သရေ', 'D')}</th><th>${tr('ရှုံး', 'L')}</th><th>GD</th><th>${tr('မှတ်', 'Pts')}</th></tr></thead><tbody>${
      entries.map((e) => {
        const hl = String(e.id) === homeId || String(e.id) === awayId;
        const rec = e.id && TEAMS_MM[e.id];
        const tn = teamLabel(rec, e.team);
        const zn = zoneOfEntry(e) || zoneOfRank(EVENT_LEAGUE[h.id] || EVENT_LEAGUE[comp.id] || state.league, Number(stat(e, 'rank')));
        return `<tr${zoneRowAttrs(zn, hl ? 'fm-table-hl' : '')}><td>${esc(stat(e, 'rank'))}</td><td class="fm-tl"><span class="fm-tl-in">${e.id ? `<img class="fm-tl-crest fm-crest-tap" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(e.id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onclick="event.stopPropagation();openTeamDetail('${esc(e.id)}')" onerror="this.remove()">` : ''}<span class="fm-tl-name">${esc(tn)}</span></span></td><td>${esc(stat(e, 'gamesPlayed'))}</td><td>${esc(stat(e, 'wins'))}</td><td>${esc(stat(e, 'ties'))}</td><td>${esc(stat(e, 'losses'))}</td><td>${esc(stat(e, 'pointDifferential'))}</td><td><b>${esc(stat(e, 'points'))}</b></td></tr>`;
      }).join('')
    }</tbody></table></div>${zoneLegendHtml(entries.map((e) => zoneOfEntry(e) || zoneOfRank(EVENT_LEAGUE[h.id] || EVENT_LEAGUE[comp.id] || state.league, Number(stat(e, 'rank')))))}`;
  }

  const xgSlot = (stateName !== 'pre')
    ? `<div class="fm-stat" id="fmXgSlot"><div class="fm-stat-top"><b>–</b><span>${tr('xG (မျှော်မှန်းဂိုး)', 'xG (Expected goals)')}</span><b>–</b></div></div>`
    : '';
  const bt = (d.boxscore && d.boxscore.teams) || [];
  const bh = bt.find((x) => String((x.team || {}).id) === homeId) || bt[0] || {};
  const ba = bt.find((x) => String((x.team || {}).id) === awayId) || bt[1] || {};
  const statVal = (t, n) => { const s = (t.statistics || []).find((x) => x.name === n); return s ? s.displayValue : null; };
  const STAT_DEFS = [
    ['possessionPct', tr('ဘောလုံးပိုင်ဆိုင်မှု %', 'Possession %')], ['totalShots', tr('စုစုပေါင်းကန်ချက်', 'Total shots')],
    ['shotsOnTarget', tr('ဂိုးပေါက်တည့်', 'Shots on target')], ['blockedShots', tr('ပိတ်ဆို့ခံရ', 'Blocked shots')],
    ['wonCorners', tr('ကော်နာ', 'Corners')], ['foulsCommitted', tr('ပြစ်ဒဏ်', 'Fouls')],
    ['offsides', tr('အော့ဖ်ဆိုဒ်', 'Offsides')], ['saves', tr('ဂိုးသမားကာကွယ်', 'Saves')],
    ['accuratePasses', tr('တိကျသော ပေးပို့မှု', 'Accurate passes')], ['totalPasses', tr('ပေးပို့မှု စုစုပေါင်း', 'Total passes')],
    ['yellowCards', tr('အဝါကတ်', 'Yellow cards')], ['redCards', tr('အနီကတ်', 'Red cards')],
    ['passPct', tr('ပေးပို့မှု တိကျချက်', 'Pass accuracy')], ['accurateCrosses', tr('တိကျသော ဖြတ်တင်ဘော', 'Accurate crosses')],
    ['totalCrosses', tr('ဖြတ်တင်ဘော စုစုပေါင်း', 'Total crosses')], ['effectiveTackles', tr('ဘောလုံးဖြတ်ယူ', 'Tackles won')],
    ['interceptions', tr('ကြားဖြတ်ယူ', 'Interceptions')], ['effectiveClearance', tr('ရှင်းထုတ်', 'Clearances')],
    ['shotPct', tr('ကန်ချက် တိကျချက်', 'Shot accuracy')],
  ];
  let statsHtml = xgSlot + (stateName !== 'pre' ? '<div id="fmMomentum"></div><div id="fmShotmap"></div><div id="fmSofaStats"></div>' : '');
  const possH = parseFloat(statVal(bh, 'possessionPct')), possA = parseFloat(statVal(ba, 'possessionPct'));
  if (!Number.isNaN(possH) && !Number.isNaN(possA) && possH + possA > 0) {
    const hp2 = Math.round((possH / (possH + possA)) * 100);
    statsHtml = `<div class="fm-poss"><div class="fm-poss-donut" style="background:conic-gradient(var(--fm-green) 0 ${hp2}%, #f59e0b ${hp2}% 100%)"><span>${hp2}%</span></div>
      <div class="fm-poss-labels"><span><i class="fm-dot-home"></i>${esc(nm(hm))} ${hp2}%</span><b>${tr('ဘောလုံးပိုင်ဆိုင်မှု', 'Possession')}</b><span>${100 - hp2}% ${esc(nm(aw))}<i class="fm-dot-away"></i></span></div></div>` + statsHtml;
  }
  STAT_DEFS.forEach(([key, label]) => {
    const hv = statVal(bh, key), av = statVal(ba, key);
    if (hv == null && av == null) return;
    let hvD = hv, avD = av;
    if (/Pct$/.test(key)) {
      const pct = (v) => { const n = parseFloat(v); return Number.isNaN(n) ? '–' : Math.round((n <= 1 ? n * 100 : n)) + '%'; };
      hvD = pct(hv); avD = pct(av);
    }
    const hn = parseFloat(hv) || 0, an = parseFloat(av) || 0;
    const tot = hn + an;
    const hp = tot > 0 ? Math.round((hn / tot) * 100) : 50;
    statsHtml += `<div class="fm-stat">
      <div class="fm-stat-top"><b>${esc(hv == null ? '–' : hvD)}</b><span>${esc(label)}</span><b>${esc(av == null ? '–' : avD)}</b></div>
      <div class="fm-stat-bar"><span class="fm-stat-home" style="width:${hp}%"></span><span class="fm-stat-away" style="width:${100 - hp}%"></span></div>
    </div>`;
  });
  if (!statsHtml || statsHtml === xgSlot) statsHtml = xgSlot + '<div class="fm-empty">' + tr('စာရင်းအင်း မရှိသေးပါ။', 'No stats yet.') + '</div>';

  let h2hHtml = '';
  const series = (d.seasonseries || []).find((s) => s.type === 'head-to-head') || (d.seasonseries || [])[0];
  const h2hEvents = (series && series.events) || [];
  if (h2hEvents.length) {
    let wH = 0, wA = 0, dr = 0;
    const rows = h2hEvents.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).map((ev) => {
      const cs = ev.competitors || [];
      const hc = cs.find((c) => c.homeAway === 'home') || cs[0] || {};
      const ac = cs.find((c) => c.homeAway === 'away') || cs[1] || {};
      const hs = parseInt(hc.score, 10), as2 = parseInt(ac.score, 10);
      if (!Number.isNaN(hs) && !Number.isNaN(as2)) {
        if (hs === as2) dr++;
        else {
          const winnerId = hs > as2 ? String((hc.team || {}).id) : String((ac.team || {}).id);
          if (winnerId === homeId) wH++; else if (winnerId === awayId) wA++;
        }
      }
      const date = (ev.date || '').slice(0, 10);
      const hn = (hc.team || {}).displayName || '';
      const an = (ac.team || {}).displayName || '';
      const hLogo = (hc.team && hc.team.id) ? `<img class="fm-h2h-crest fm-crest-tap" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(hc.team.id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onclick="event.stopPropagation();openTeamDetail('${esc(hc.team.id)}')" onerror="this.style.display='none'">` : '';
      const aLogo = (ac.team && ac.team.id) ? `<img class="fm-h2h-crest fm-crest-tap" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(ac.team.id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onclick="event.stopPropagation();openTeamDetail('${esc(ac.team.id)}')" onerror="this.style.display='none'">` : '';
      return `<div class="fm-h2h-row"><span class="fm-h2h-date">${esc(date)}</span><span class="fm-h2h-match">${hLogo}${esc(hn)} <b>${esc(hc.score != null ? hc.score : '?')} - ${esc(ac.score != null ? ac.score : '?')}</b> ${esc(an)}${aLogo}</span></div>`;
    }).join('');
    const tot = wH + dr + wA || 1;
    h2hHtml = `<div class="fm-h2h-sum">
      <div><b>${wH}</b><span>${esc(nm(hm))} ${tr('နိုင်', 'wins')}</span></div>
      <div><b>${dr}</b><span>${tr('သရေ', 'Draws')}</span></div>
      <div><b>${wA}</b><span>${esc(nm(aw))} ${tr('နိုင်', 'wins')}</span></div>
    </div>
    <div class="fm-stat-bar fm-h2h-bar"><span class="fm-stat-home" style="width:${Math.round((wH / tot) * 100)}%"></span><span class="fm-h2h-draw" style="width:${Math.round((dr / tot) * 100)}%"></span><span class="fm-stat-away" style="width:${Math.round((wA / tot) * 100)}%"></span></div>
    ${rows}<div id="fmH2HFull"></div>`;
  } else {
    h2hHtml = '<div id="fmH2HFull"><div class="fm-empty">' + tr('ထိပ်တိုက်တွေ့ဆုံမှု မှတ်တမ်း ရှာနေသည်…', 'Loading head-to-head history…') + '</div></div>';
  }

  const tabs = [
    ['facts', tr('အဖြစ်အပျက်', 'Facts'), factsHtml],
    ...(commHtml ? [['commentary', 'Commentary', commHtml]] : []),
    ['lineup', tr('လူစာရင်း', 'Lineup'), lineupHtml],
    ...(tableHtml ? [['table', tr('အဆင့်', 'Table'), tableHtml]] : []),
    ['stats', tr('စာရင်း', 'Stats'), statsHtml],
    ['h2h', 'H2H', h2hHtml],
  ];
  const leagueMeta = LEAGUES.find((l) => l.id === (EVENT_LEAGUE[h.id] || EVENT_LEAGUE[comp.id] || state.league));
  return `<div class="fm-detail">
    <div class="fm-detail-top">
      <button class="fm-back" onclick="closeModal()" aria-label="${tr('နောက်သို့', 'Back')}">←</button>
      <span class="fm-detail-league">${leagueMeta ? esc(leagueMeta.icon + ' ' + (LANG === 'en' ? leagueMeta.country + ' • ' + leagueMeta.name : leagueMeta.countryMm + ' • ' + leagueMeta.mm.replace(new RegExp('^' + leagueMeta.countryMm + '\\s*'), ''))) : tr('⚽ ပွဲအသေးစိတ်', '⚽ Match details')}<small class="fm-detail-when">${esc(fmtDateTime(comp.date))}${venue ? ' • ' + esc(venue) : ''}</small></span>
      <span class="fm-detail-spacer"></span>
    </div>
    <div class="fm-detail-head">
      <div class="fm-detail-side">
        ${logoOf(hm) ? `<img class="fm-detail-crest fm-crest-tap" src="${esc(crestUrl(logoOf(hm), 128))}" width="54" height="54" decoding="async" alt="" ${homeId ? `onclick="openTeamDetail('${esc(homeId)}')"` : ''}>` : ''}
        <div class="fm-detail-name" ${homeId ? `onclick="openTeamDetail('${esc(homeId)}')"` : ''}>${esc(nm(hm))}</div>
        ${hm.records && hm.records[0] ? `<div class="fm-detail-record">${esc(hm.records[0].summary || '')}</div>` : ''}
        ${formDotsHtml(formOf(homeId))}
        ${scorerLines(homeId)}
      </div>
      <div class="fm-detail-mid">
        <div class="fm-detail-score">${esc(hm.score != null ? hm.score : '–')} - ${esc(aw.score != null ? aw.score : '–')}</div>
        <div class="fm-detail-status${stateName === 'in' ? ' fm-live-txt' : ''}">${statusHtml}</div>
        ${(() => { const lh = hm.linescores && hm.linescores[0] && hm.linescores[0].displayValue; const la = aw.linescores && aw.linescores[0] && aw.linescores[0].displayValue; return (lh != null && la != null && stateName !== 'pre') ? `<div class="fm-detail-ht">HT ${esc(lh)} - ${esc(la)}</div>` : ''; })()}
        ${(() => { const lgId = EVENT_LEAGUE[h.id] || EVENT_LEAGUE[comp.id] || state.league; const isCup = /^(eng\.fa|eng\.league_cup|uefa\.)/.test(lgId || ''); const nt = (comp.notes || []).map((n) => n.text).filter(Boolean).join(' '); const show = nt && (isCup || /aggregate/i.test(nt)) && !/^(eng\.1|esp\.1|ita\.1|ger\.1|fra\.1|ned\.1|por\.1)$/.test(lgId || ''); return show ? `<div class="fm-detail-agg">${esc(nt)}</div>` : ''; })()}
      </div>
      <div class="fm-detail-side">
        ${logoOf(aw) ? `<img class="fm-detail-crest fm-crest-tap" src="${esc(crestUrl(logoOf(aw), 128))}" width="54" height="54" decoding="async" alt="" ${awayId ? `onclick="openTeamDetail('${esc(awayId)}')"` : ''}>` : ''}
        <div class="fm-detail-name" ${awayId ? `onclick="openTeamDetail('${esc(awayId)}')"` : ''}>${esc(nm(aw))}</div>
        ${aw.records && aw.records[0] ? `<div class="fm-detail-record">${esc(aw.records[0].summary || '')}</div>` : ''}
        ${formDotsHtml(formOf(awayId))}
        ${scorerLines(awayId)}
      </div>
    </div>
    <nav class="fm-dtabs">${tabs.map(([id, label], i) =>
      `<button class="fm-dtab${i === 0 ? ' active' : ''}" onclick="fmDetailTab('${id}', this)">${esc(label)}</button>`).join('')}
    </nav>
    ${tabs.map(([id, label, html], i) =>
      `<div class="fm-dpanel" data-panel="${id}"${i === 0 ? '' : ' style="display:none"'}>${html}</div>`).join('')}
  </div>`;
}



/* ---------- player photos: Sofascore (current kit) -> initials ----------
   ESPN/Wikipedia headshots are deliberately NOT used as a fallback:
   they are often old-kit photos. No Sofascore photo = initials. */
function playerInitials(n) {
  const parts = (n || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}
function sofaPhotoCache() {
  try { return JSON.parse(localStorage.getItem('kzz-sofa-photos') || '{}'); } catch (e) { return {}; }
}
function nameTokens(n) { return xgNorm(n).split(' ').filter(Boolean); }
function tokenSubset(a, b) { return a.length > 0 && a.every((t) => b.includes(t)); }
/* Match an ESPN player name to a Sofascore player list [{name, id, ...}].
   Handles dropped/added name parts and reordered names, e.g.
   Alisson Becker->Alisson, Lee Kang-In->Kang-in Lee,
   Mario Soriano Carreno->Mario Soriano, Chido Obi->Chido Obi-Martin,
   Ronald Koeman->Ronald Koeman Jr, Romeo Hueso Moya->Romeo Hueso. */
const COMMON_NAME_TOKENS = new Set(['silva', 'santos', 'souza', 'oliveira', 'pereira', 'costa', 'rodrigues', 'fernandes', 'goncalves', 'martins', 'moreira', 'almeida', 'ribeiro', 'carvalho', 'gomes', 'lopes', 'marques', 'ferreira', 'alves', 'monteiro', 'mendes', 'freitas', 'barbosa', 'pinto', 'cardoso', 'teixeira', 'correia', 'dias', 'araujo', 'nascimento', 'junior', 'neto', 'filho', 'pedro', 'joao', 'jose', 'carlos', 'mohamed', 'ahmed', 'ibrahim', 'kim', 'lee', 'park', 'choi', 'wang', 'zhang', 'liu', 'chen', 'yang', 'huang', 'zhou', 'song', 'tang', 'han', 'feng', 'deng', 'cao', 'peng', 'xiao', 'tian', 'dong', 'yuan', 'pan', 'jiang', 'cai', 'wei', 'ding', 'ren']);
function matchPlayerName(name, sofaPlayers) {
  const et = nameTokens(name);
  if (!et.length || !sofaPlayers || !sofaPlayers.length) return null;
  const cands = sofaPlayers.map((p) => ({ p, t: nameTokens(p.name) })).filter((x) => x.t.length);
  const pool = cands.filter((x) => tokenSubset(et, x.t) || tokenSubset(x.t, et));
  if (pool.length) {
    pool.sort((a, b) => Math.abs(a.t.length - et.length) - Math.abs(b.t.length - et.length));
    const best = Math.abs(pool[0].t.length - et.length);
    const tied = pool.filter((x) => Math.abs(x.t.length - et.length) === best);
    if (new Set(tied.map((x) => x.p.id)).size > 1) {
      const exact = tied.filter((x) => x.t.length === et.length);
      return exact.length === 1 ? exact[0].p : null; // ambiguous: initials beat a wrong photo
    }
    return pool[0].p;
  }
  // Last resort: one distinctive shared name part, unique in the squad
  // (e.g. Zabi Gueu -> Patrick Zabi). Common surnames never qualify.
  const shared = cands.filter((x) => x.t.some((t) => t.length >= 4 && et.includes(t)
    && !COMMON_NAME_TOKENS.has(t)
    && (t === et[et.length - 1] || t === x.t[x.t.length - 1])));
  return new Set(shared.map((x) => x.p.id)).size === 1 ? shared[0].p : null;
}
/* Static precomputed photos (player-photos.json, built server-side):
   client-side Sofascore API fetch fails in some WebViews/networks, so the
   static map is the primary source; live Sofascore is only an enhancement. */
let STATIC_PHOTOS = null;
let STATIC_PHOTOS_PROMISE = null;
function loadStaticPhotos() {
  if (!STATIC_PHOTOS_PROMISE) {
    STATIC_PHOTOS_PROMISE = fetch('player-photos.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { STATIC_PHOTOS = (d && d.players) || {}; applyStaticPhotos(); return STATIC_PHOTOS; })
      .catch(() => { STATIC_PHOTOS = {}; return STATIC_PHOTOS; });
  }
  return STATIC_PHOTOS_PROMISE;
}
function applyStaticPhotos() {
  document.querySelectorAll('img.fm-player-photo, img.fm-lu-photo').forEach((img) => {
    if (img.getAttribute('src')) return;
    const sid = cachedSofaId(img.dataset.player || '');
    if (sid) { img.dataset.sofa = '1'; img.style.display = ''; img.src = `photos/${sid}.jpg`; img.onerror = () => { img.onerror = null; img.src = `https://img.sofascore.com/api/v1/player/${sid}/image`; }; }
  });
}
function lookupPhotoMap(map, name) {
  if (!map) return null;
  if (map[xgNorm(name)]) return map[xgNorm(name)];
  const et = nameTokens(name);
  if (!et.length) return null;
  const hits = Object.keys(map).filter((k) => {
    const kt = k.split(' ').filter(Boolean);
    return tokenSubset(et, kt) || tokenSubset(kt, et);
  });
  return new Set(hits.map((k) => map[k])).size === 1 ? map[hits[0]] : null;
}
function cachedSofaId(name) {
  return lookupPhotoMap(STATIC_PHOTOS, name) || lookupPhotoMap(sofaPhotoCache(), name);
}
function photoImg(cls, name) {
  const sid = cachedSofaId(name);
  const src = sid ? `photos/${sid}.jpg` : '';
  return `<img class="${cls}" data-player="${esc(name || '')}"${sid ? ' data-sofa="1"' : ''}${src ? ` src="${esc(src)}"` : ' style="display:none"'} alt="" loading="lazy" decoding="async" onload="photoOk(this)" onerror="photoErr(this)">`;
}
function photoOk(img) {
  img.style.display = '';
  const wrap = img.closest('.fm-player-dot, .fm-lu-ava');
  if (wrap) wrap.classList.add('has-photo');
}
function photoErr(img) {
  img.style.display = 'none';
  img.removeAttribute('src');
  const wrap = img.closest('.fm-player-dot, .fm-lu-ava');
  if (wrap) wrap.classList.remove('has-photo');
}
loadStaticPhotos();

/* ---------- xG from Sofascore (real data, CORS-open) ---------- */
const XG_CACHE = {};
function xgNorm(n) {
  return (n || '').toLowerCase()
    .replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/ø/g, 'o')
    .replace(/đ/g, 'd').replace(/ł/g, 'l').replace(/þ/g, 'th').replace(/ð/g, 'd')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\bst\b/g, 'saint')
    .replace(/\b(fc|cf|sc|ac|as|ss|us|rc|cd|ud|sd|de|la|the|afc|sv|vfb|vfl|tsg|fsv|bsc|ssc|acf|cfc|ogc|losc|rsc|krc|sl|ca|aj|sco|jk|fk|sk|bk|ff|cp|bc|club|calcio|stade)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}
/* Canonical team names so ESPN and Sofascore spellings meet in the middle:
   Racing Santander / Real Racing Club, FC Cologne / 1. FC Köln,
   Hamburg SV / Hamburger SV, Borussia Mönchengladbach / Borussia M'gladbach,
   Ajax Amsterdam / AFC Ajax, Internazionale / Inter, Mainz / 1. FSV Mainz 05. */
const TEAM_ALIAS = {
  'm gladbach': 'monchengladbach', 'gladbach': 'monchengladbach',
  'cologne': 'koln', 'hamburger': 'hamburg',
  'internazionale': 'inter', 'inter milan': 'inter',
  'psg': 'paris saint germain', 'lyonnais': 'lyon',
  'rennais': 'rennes', 'brestois': 'brest',
  'praha': 'prague', 'kiev': 'kyiv', 'kobenhavn': 'copenhagen',
  'wolves': 'wolverhampton', 'utd': 'united',
  'man utd': 'manchester united', 'man city': 'manchester city',
  'tottenham hotspur': 'tottenham',
  'bayern munchen': 'bayern', 'bayern munich': 'bayern',
  'sporting lisbon': 'sporting',
  'red bull salzburg': 'salzburg', 'rb salzburg': 'salzburg',
  'nycfc': 'new york city', 'los angeles galaxy': 'galaxy',
  'real racing': 'racing', 'rcd mallorca': 'mallorca', 'real mallorca': 'mallorca',
};
function teamCanon(n) {
  let s = ' ' + xgNorm(n) + ' ';
  Object.keys(TEAM_ALIAS).sort((a, b) => b.length - a.length).forEach((k) => {
    s = s.split(' ' + k + ' ').join(' ' + TEAM_ALIAS[k] + ' ');
  });
  return s.trim().split(' ')
    .filter((t) => t && !/^\d+$/.test(t) && t !== 'rb' && t !== 'sg')
    .join(' ');
}
const GENERIC_TEAM_TOKENS = new Set(['united', 'city', 'town', 'union', 'dynamo', 'sparta', 'slavia', 'inter', 'paris', 'madrid', 'milan', 'roma', 'rovers', 'wanderers', 'county', 'albion']);
function xgNameMatch(a, b) {
  const x = teamCanon(a), y = teamCanon(b);
  if (!x || !y) return false;
  if (x === y) return true;
  const xt = x.split(' '), yt = y.split(' ');
  const shorter = xt.length <= yt.length ? xt : yt;
  // A lone generic word (United, City, Inter...) must match exactly,
  // never as a subset of another club's name.
  if (shorter.length === 1 && GENERIC_TEAM_TOKENS.has(shorter[0])) return false;
  return tokenSubset(xt, yt) || tokenSubset(yt, xt);
}
/* Find the Sofascore event for an ESPN fixture. The combined search misses
   some fixtures (Lecce v Internazionale returns nothing useful), so fall
   back to canonical-name and single-team searches, then to each matched
   team's own event list. Both sides + kickoff window must agree. */
const SOFA_EVENT_PROMISES = {};
function sofaEventFor(homeName, awayName, kickoff) {
  const key = homeName + '|' + awayName + '|' + kickoff;
  if (!SOFA_EVENT_PROMISES[key]) SOFA_EVENT_PROMISES[key] = findSofaEvent(homeName, awayName, kickoff);
  return SOFA_EVENT_PROMISES[key];
}
async function findSofaEvent(homeName, awayName, kickoff) {
  const isMatch = (e) => e && e.homeTeam && e.awayTeam && e.startTimestamp
    && Math.abs(e.startTimestamp * 1000 - kickoff) < 36 * 3600 * 1000
    && xgNameMatch(e.homeTeam.name, homeName) && xgNameMatch(e.awayTeam.name, awayName);
  const queries = [];
  const addQ = (q) => { q = (q || '').trim(); if (q && !queries.includes(q)) queries.push(q); };
  addQ(homeName + ' ' + awayName);
  addQ(teamCanon(homeName) + ' ' + teamCanon(awayName));
  addQ(homeName);
  addQ(awayName);
  addQ(teamCanon(homeName));
  addQ(teamCanon(awayName));
  const teamIds = [];
  for (const q of queries) {
    try {
      const sr = await getJSON('https://www.sofascore.com/api/v1/search/all?q=' + encodeURIComponent(q));
      const ents = ((sr && sr.results) || []).map((r) => r.entity).filter(Boolean);
      const ev = ents.find(isMatch);
      if (ev) return ev;
      ents.forEach((e) => {
        if (e.id && e.name && !e.homeTeam && !teamIds.includes(e.id)
          && (xgNameMatch(e.name, homeName) || xgNameMatch(e.name, awayName))) teamIds.push(e.id);
      });
    } catch (e) { /* try next query */ }
  }
  for (const tid of teamIds.slice(0, 2)) {
    for (const kind of ['next', 'previous']) {
      try {
        const d = await getJSON('https://www.sofascore.com/api/v1/team/' + tid + '/events/' + kind + '/0');
        const ev = ((d && d.events) || []).find(isMatch);
        if (ev) return ev;
      } catch (e) { /* 404 when a side has no events */ }
    }
  }
  return null;
}
async function loadXg(d) {
  try {
    const slot = document.getElementById('fmXgSlot');
    if (!slot) return;
    const comp = (d.header && d.header.competitions && d.header.competitions[0]) || {};
    const comps = comp.competitors || [];
    const hm = comps.find((x) => x.homeAway === 'home') || {};
    const aw = comps.find((x) => x.homeAway === 'away') || {};
    const homeName = (hm.team && (hm.team.displayName || hm.team.name)) || '';
    const awayName = (aw.team && (aw.team.displayName || aw.team.name)) || '';
    const kickoff = comp.date ? new Date(comp.date).getTime() : 0;
    if (!homeName || !awayName) return;
    const cacheKey = homeName + '|' + awayName + '|' + (comp.date || '').slice(0, 10);
    let xg = XG_CACHE[cacheKey];
    if (!xg) {
      const ev = await sofaEventFor(homeName, awayName, kickoff);
      if (!ev) { slot.remove(); return; }
      const st = await getJSON(`https://www.sofascore.com/api/v1/event/${ev.id}/statistics`);
      const all = ((st && st.statistics) || []).find((x) => x.period === 'ALL');
      let item = null;
      if (all) for (const g of all.groups || []) { item = (g.statisticsItems || []).find((i) => i.name === 'Expected goals'); if (item) break; }
      if (!item) { slot.remove(); return; }
      xg = { home: item.home, away: item.away };
      XG_CACHE[cacheKey] = xg;
    }
    const hn = parseFloat(xg.home) || 0, an = parseFloat(xg.away) || 0;
    const tot = hn + an;
    const hp = tot > 0 ? Math.round((hn / tot) * 100) : 50;
    slot.innerHTML = `<div class="fm-stat-top"><b>${esc(xg.home)}</b><span>${tr('xG (မျှော်မှန်းဂိုး)', 'xG (Expected goals)')}</span><b>${esc(xg.away)}</b></div><div class="fm-stat-bar"><span class="fm-stat-home" style="width:${hp}%"></span><span class="fm-stat-away" style="width:${100 - hp}%"></span></div>`;
  } catch (e) {
    const slot = document.getElementById('fmXgSlot');
    if (slot) slot.remove();
  }
}

/* ---------- Sofascore extras: ratings, momentum, shot map, referee ---------- */
async function sofaEvent(d) {
  const comp = (d.header && d.header.competitions && d.header.competitions[0]) || {};
  const comps = comp.competitors || [];
  const hm = comps.find((x) => x.homeAway === 'home') || {};
  const aw = comps.find((x) => x.homeAway === 'away') || {};
  const homeName = (hm.team && (hm.team.displayName || hm.team.name)) || '';
  const awayName = (aw.team && (aw.team.displayName || aw.team.name)) || '';
  const kickoff = comp.date ? new Date(comp.date).getTime() : 0;
  if (!homeName || !awayName || !kickoff) return null;
  try { return await sofaEventFor(homeName, awayName, kickoff); } catch (e) { return null; }
}
function ratingBadge(r) {
  const v = parseFloat(r);
  if (!v) return '';
  const cls = v >= 7.5 ? 'rt-high' : v >= 6.5 ? 'rt-mid' : 'rt-low';
  return `<span class="rt-badge ${cls}">${v.toFixed(1)}</span>`;
}
async function loadSofaExtras(d) {
  try {
    await loadStaticPhotos(); applyStaticPhotos();
    const ev = await sofaEvent(d);
    if (!ev) return; // static photos already shown; no old-kit ESPN fallback
    const base = `https://www.sofascore.com/api/v1/event/${ev.id}`;
    const [lu, graph, sm, evd, sofaStats] = await Promise.all([
      getJSON(base + '/lineups').catch(() => null),
      getJSON(base + '/graph').catch(() => null),
      getJSON(base + '/shotmap').catch(() => null),
      getJSON(base).catch(() => null),
      getJSON(base + '/statistics').catch(() => null),
    ]);
    // coach names
    const evFull = (evd && evd.event) || ev;
    [['home', evFull.homeTeam], ['away', evFull.awayTeam]].forEach(([side, tm]) => {
      const mgr = tm && tm.manager && tm.manager.name;
      if (!mgr) return;
      document.querySelectorAll('.fm-coach').forEach((el) => {
        if (xgNameMatch(el.dataset.coach || '', (tm && tm.name) || '')) el.innerHTML = '👔 ' + tr('နည်းပြ', 'Coach') + ' ' + esc(mgr);
      });
    });
    // extra Sofascore stats (big chances, xGOT, duels...)
    const ssSlot = document.getElementById('fmSofaStats');
    if (ssSlot && sofaStats && sofaStats.statistics) {
      const allPer = sofaStats.statistics.find((x) => x.period === 'ALL');
      const items = {};
      if (allPer) (allPer.groups || []).forEach((g) => (g.statisticsItems || []).forEach((i) => { if (!(i.name in items)) items[i.name] = i; }));
      const WANT = [
        ['Big chances', tr('ဂိုးရနိုင်ခြေ အကြီးစား', 'Big chances')],
        ['Big chances missed', tr('လွဲချော်သော အခွင့်အရေး', 'Big chances missed')],
        ['Expected goals on target', 'xGOT'],
        ['Shots inside box', tr('ဧရိယာတွင်း ကန်ချက်', 'Shots inside box')],
        ['Shots outside box', tr('ဧရိယာပြင် ကန်ချက်', 'Shots outside box')],
        ['Touches in penalty area', tr('ပင်နယ်တီဧရိယာ ထိချက်', 'Touches in box')],
        ['Duels', tr('ယှဉ်ပြိုင်မှု', 'Duels')],
        ['Dribbles', tr('လှည့်စားဖြတ်ကျော်', 'Dribbles')],
        ['Recoveries', tr('ဘောလုံးပြန်ရ', 'Recoveries')],
        ['Goals prevented', tr('ဂိုးသမား ကာကွယ်ဂိုး', 'Goals prevented')],
        ['Distance covered', tr('ပြေးလွှားအကွာအဝေး', 'Distance covered')],
        ['Average rating', tr('ပျမ်းမျှ အဆင့်', 'Average rating')],
      ];
      const rows = WANT.filter(([k]) => items[k]).map(([k, label]) => {
        const it = items[k];
        const hn = parseFloat(it.home) || 0, an = parseFloat(it.away) || 0;
        const tot = hn + an; const hp = tot > 0 ? Math.round((hn / tot) * 100) : 50;
        return `<div class="fm-stat"><div class="fm-stat-top"><b>${esc(it.home)}</b><span>${esc(label)}</span><b>${esc(it.away)}</b></div><div class="fm-stat-bar"><span class="fm-stat-home" style="width:${hp}%"></span><span class="fm-stat-away" style="width:${100 - hp}%"></span></div></div>`;
      }).join('');
      if (rows) ssSlot.innerHTML = `<div class="fm-odds-title">📊 ${tr('အသေးစိတ် စာရင်း', 'Detailed stats')} <small>(Sofascore)</small></div>` + rows;
    }
    const refSlot = document.getElementById('fmRefSlot');
    const ref = evd && evd.event && evd.event.referee;
    if (refSlot && ref && ref.name) refSlot.innerHTML = `${refSlot.parentElement && refSlot.parentElement.textContent.trim() ? ' • ' : ''}🧑‍⚖️ ${tr('ဒိုင်', 'Referee')} ${esc(ref.name)}`;
    // top performers + team avg ratings
    const factsSlot = document.getElementById('fmSofaFacts');
    if (lu && (lu.home || lu.away)) {
      const rated = [];
      [['home', ev.homeTeam], ['away', ev.awayTeam]].forEach(([side, tm]) => {
        const players = (lu[side] && lu[side].players) || [];
        const rs = players.map((p) => p.statistics && p.statistics.rating).filter((r) => r);
        if (rs.length) {
          const avg = rs.reduce((a, b) => a + b, 0) / rs.length;
          document.querySelectorAll('.fm-team-rating').forEach((el) => {
            if (xgNameMatch(el.dataset.team || '', (tm && tm.name) || '')) el.innerHTML = ratingBadge(avg);
          });
        }
        players.forEach((p) => {
          const r = p.statistics && p.statistics.rating;
          if (r && p.player) rated.push({ name: p.player.name, team: (tm && tm.name) || '', rating: r, goals: (p.statistics && p.statistics.goals) || 0, assists: (p.statistics && p.statistics.goalAssist) || 0 });
        });
      });
      rated.sort((a, b) => b.rating - a.rating);
      const sofaPlayers = [];
      [['home'], ['away']].forEach(([side]) => {
        ((lu[side] && lu[side].players) || []).forEach((p) => {
          if (p.player && p.player.id && p.player.name) {
            sofaPlayers.push({ name: p.player.name, id: p.player.id, rating: p.statistics && p.statistics.rating });
          }
        });
      });
      // fill every player's rating badge in lineup (token-matched names)
      document.querySelectorAll('.fm-p-rating').forEach((el) => {
        const m = matchPlayerName(el.dataset.player || '', sofaPlayers);
        if (m && m.rating) el.innerHTML = ratingBadge(m.rating);
      });
      const photoCache = sofaPhotoCache();
      let cacheDirty = false;
      document.querySelectorAll('img.fm-player-photo, img.fm-lu-photo').forEach((img) => {
        const nm = img.dataset.player || '';
        const m = matchPlayerName(nm, sofaPlayers);
        if (!m) return; // initials stay; never an old-kit ESPN photo
        if (photoCache[xgNorm(nm)] !== m.id) { photoCache[xgNorm(nm)] = m.id; cacheDirty = true; }
        const url = `photos/${m.id}.jpg`;
        if (img.getAttribute('src') !== url) { img.dataset.sofa = '1'; img.style.display = ''; img.src = url; }
      });
      if (cacheDirty) {
        try {
          const keys = Object.keys(photoCache);
          if (keys.length > 800) keys.slice(0, keys.length - 800).forEach((k) => delete photoCache[k]);
          localStorage.setItem('kzz-sofa-photos', JSON.stringify(photoCache));
        } catch (e) {}
      }
      // missing players (injured/suspended)
      [['home', ev.homeTeam], ['away', ev.awayTeam]].forEach(([side, tm]) => {
        const miss = ((lu[side] && lu[side].missingPlayers) || []).map((x) => x.player && x.player.name).filter(Boolean);
        if (!miss.length) return;
        document.querySelectorAll('.fm-coach').forEach((el) => {
          if (xgNameMatch(el.dataset.coach || '', (tm && tm.name) || '')) {
            el.insertAdjacentHTML('afterend', `<div class="fm-missing">🚑 ${tr('မပါနိုင်သူများ', 'Missing')}: ${esc(miss.join(', '))}</div>`);
          }
        });
      });
      if (factsSlot && rated.length) {
        factsSlot.innerHTML = `<div class="fm-top-perf"><div class="fm-odds-title">⭐ ${tr('အကောင်းဆုံး ကစားသမားများ', 'Top performers')} <small>(Sofascore)</small></div>` +
          rated.slice(0, 3).map((p) => `<div class="fm-top-row">${ratingBadge(p.rating)}<span class="fm-top-name">${esc(p.name)}<small>${esc(p.team)}${p.goals ? ' • ⚽ ' + p.goals : ''}${p.assists ? ' • 🅰️ ' + p.assists : ''}</small></span></div>`).join('') + '</div>';
      }
    }
    // momentum graph
    const momSlot = document.getElementById('fmMomentum');
    const pts = (graph && graph.graphPoints) || [];
    if (momSlot && pts.length > 5) {
      const W = 320, H = 84, mid = H / 2;
      const maxM = Math.max(...pts.map((p) => p.minute), 90);
      const bars = pts.map((p) => {
        const x = (p.minute / maxM) * W;
        const h = Math.min(Math.abs(p.value), 100) / 100 * (mid - 4);
        const y = p.value >= 0 ? mid - h : mid;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="2.4" height="${Math.max(h, 1).toFixed(1)}" class="${p.value >= 0 ? 'mom-home' : 'mom-away'}"/>`;
      }).join('');
      momSlot.innerHTML = `<div class="fm-momentum"><div class="fm-odds-title">📈 ${tr('တိုက်စစ် အရှိန်', 'Attack momentum')} <small>(Sofascore)</small></div>
        <div class="fm-mom-teams"><span>${esc(ev.homeTeam.name)}</span><span>${esc(ev.awayTeam.name)}</span></div>
        <svg viewBox="0 0 ${W} ${H}" class="fm-mom-svg" preserveAspectRatio="none"><line x1="0" y1="${mid}" x2="${W}" y2="${mid}" class="mom-axis"/>${bars}</svg></div>`;
    }
    // shot map
    const smSlot = document.getElementById('fmShotmap');
    const shots = (sm && sm.shotmap) || [];
    if (smSlot && shots.length) {
      const W = 320, H = 200;
      const dots = shots.map((sh) => {
        const c = sh.playerCoordinates || {};
        let x = (c.x / 100) * W, y = (c.y / 100) * H;
        if (!sh.isHome) { x = W - x; y = H - y; }
        const goal = sh.shotType === 'goal';
        const r = 3 + Math.min((sh.xg || 0) * 10, 6);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="shot-dot ${sh.isHome ? 'shot-home' : 'shot-away'}${goal ? ' shot-goal' : ''}"><title>${esc((sh.player && sh.player.name) || '')} ${esc(sh.time || '')}' xG ${(sh.xg || 0).toFixed(2)}</title></circle>`;
      }).join('');
      smSlot.innerHTML = `<div class="fm-shotmap"><div class="fm-odds-title">🎯 ${tr('ကန်ချက် မြေပုံ', 'Shot map')} <small>(Sofascore • xG ${tr('အရွယ်', 'size')})</small></div>
        <div class="fm-mom-teams"><span>● ${esc(ev.homeTeam.name)}</span><span>● ${esc(ev.awayTeam.name)}</span></div>
        <svg viewBox="0 0 ${W} ${H}" class="fm-pitch-svg">
          <rect x="2" y="2" width="${W - 4}" height="${H - 4}" class="pitch-line"/>
          <line x1="${W / 2}" y1="2" x2="${W / 2}" y2="${H - 2}" class="pitch-line"/>
          <circle cx="${W / 2}" cy="${H / 2}" r="26" class="pitch-line"/>
          <rect x="2" y="${H / 2 - 44}" width="44" height="88" class="pitch-line"/>
          <rect x="${W - 46}" y="${H / 2 - 44}" width="44" height="88" class="pitch-line"/>
          ${dots}</svg></div>`;
    }
  } catch (e) { /* initials stay */ }
}

/* ---------- goal alerts for favorite team ---------- */
let prevScores = {};
const BIG_TEAM_NAMES = ['Arsenal','Manchester City','Liverpool','Chelsea','Manchester United','Tottenham Hotspur','Real Madrid','Barcelona','Atlético Madrid','Internazionale','AC Milan','Juventus','Napoli','Bayern Munich','Borussia Dortmund','Bayer Leverkusen','Paris Saint-Germain'];
function isBigMatch(m) {
  const names = [m.home.full, m.home.name, m.away.full, m.away.name];
  return BIG_TEAM_NAMES.some((b) => names.includes(b));
}
function checkFavGoals(matches) {
  for (const m of matches) {
    const watched = isFavMatch(m) || isBigMatch(m);
    if (!watched) continue;
    const key = m.id;
    const cur = `${m.homeScore}-${m.awayScore}`;
    const prev = prevScores[key];
    if (prev && prev !== cur) {
      const ph = parseInt(prev.split('-')[0] || 0), pa = parseInt(prev.split('-')[1] || 0);
      if (Number(m.homeScore) > ph) showGoalAlert(m, m.home);
      else if (Number(m.awayScore) > pa) showGoalAlert(m, m.away);
    }
    prevScores[key] = cur;
  }
}
function notifyGoal(title, body) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if (localStorage.getItem('kzz_goal_notify') !== '1') return;
    const n = new Notification(title, { body, icon: 'icon-192.png', tag: 'kzz-goal' });
    n.onclick = () => { try { window.focus(); } catch (e) {} n.close(); };
  } catch (e) {}
}
function updateBellBtn() {
  const b = document.getElementById('bellBtn');
  if (!b) return;
  let on = false, denied = false;
  try { on = localStorage.getItem('kzz_goal_notify') === '1'; } catch (e) {}
  if ('Notification' in window && Notification.permission === 'denied') denied = true;
  b.innerHTML = (on && !denied) ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 9.5-4.4M18 11v5l1.5 3h-15l1.5-3"/><path d="M10 21a2.2 2.2 0 0 0 4 0M4 4l16 16"/></svg>';
  b.title = denied ? tr('Notification ပိတ်ထားတယ် — browser setting မှာ ဖွင့်ပါ', 'Notifications blocked — enable in browser settings') : (on ? tr('ဂိုး notification ဖွင့်ထားပြီ (site ဖွင့်ထားချိန်ပဲ)', 'Goal notifications on (while site is open)') : tr('ဂိုး notification ဖွင့်မယ် (site ဖွင့်ထားချိန်ပဲ ရမယ်)', 'Turn on goal notifications (while site is open)'));
  b.classList.toggle('bell-on', on && !denied);
}
async function toggleGoalNotify() {
  if (!('Notification' in window)) { alert(tr('ဒီ browser က notification မရဘူး', 'This browser does not support notifications')); return; }
  let on = false;
  try { on = localStorage.getItem('kzz_goal_notify') === '1'; } catch (e) {}
  if (on) {
    try { localStorage.setItem('kzz_goal_notify', '0'); } catch (e) {}
    updateBellBtn(); return;
  }
  let perm = Notification.permission;
  if (perm === 'default') { try { perm = await Notification.requestPermission(); } catch (e) {} }
  if (perm !== 'granted') {
    alert(tr('Notification ခွင့်မပြုရင် ဂိုးသတင်း မပို့နိုင်ဘူး။ Browser setting မှာ ဖွင့်ပေးပါ။', 'Without permission we cannot send goal alerts. Enable notifications in browser settings.'));
    updateBellBtn(); return;
  }
  try { localStorage.setItem('kzz_goal_notify', '1'); } catch (e) {}
  updateBellBtn();
  notifyGoal('🔔 KZZ Football Live', tr('ဂိုး notification ဖွင့်ပြီ — site/PWA ဖွင့်ထားချိန်မှာ အသင်းကြီးပွဲတွေ ဂိုးဝင်ရင် သတင်းပို့မယ်။', 'Goal notifications on — we will alert you while the site/PWA is open.'));
}
window.toggleGoalNotify = toggleGoalNotify;
function showGoalAlert(m, scoringTeam) {
  const favName = (scoringTeam && (scoringTeam.full || scoringTeam.name)) || '';
  const homeNm = m.home.full || m.home.name || '', awayNm = m.away.full || m.away.name || '';
  notifyGoal(`⚽ ${tr('ဂိုးးးး!', 'GOAL!')} ${favName}`, `${homeNm} ${m.homeScore} - ${m.awayScore} ${awayNm}${m.clock ? ' (' + m.clock + ')' : ''}`);
  const banner = document.createElement('div');
  banner.className = 'goal-alert';
  banner.innerHTML = `⚽ <b>${tr('ဂိုးးးး!', 'GOAL!')}</b> ${esc(favName)}${tr(' ဂိုးသွင်းပြီ!', ' scored!')} (${esc(m.homeScore)} - ${esc(m.awayScore)})`;
  document.body.appendChild(banner);
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523, 659, 784].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.15);
      g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.15 + 0.4);
      o.start(ctx.currentTime + i * 0.15); o.stop(ctx.currentTime + i * 0.15 + 0.45);
    });
  } catch (e) {}
  setTimeout(() => banner.remove(), 8000);
  banner.onclick = () => banner.remove();
}

/* ---------- player detail ---------- */
const POS_MM_FULL = {
  'Goalkeeper': 'ဂိုးသမား', 'Defender': 'နောက်တန်း',
  'Left Back': 'ဘယ်နောက်တန်း', 'Right Back': 'ညာနောက်တန်း',
  'Centre Back': 'နောက်တန်း', 'Center Back': 'နောက်တန်း',
  'Midfielder': 'ကွင်းလယ်', 'Defensive Midfielder': 'ကွင်းလယ်ခံစစ်',
  'Central Midfielder': 'ကွင်းလယ်', 'Attacking Midfielder': 'ကွင်းလယ်',
  'Left Midfielder': 'ဘယ်တောင်ပံ', 'Right Midfielder': 'ညာတောင်ပံ',
  'Left Wing': 'ဘယ်တောင်ပံ', 'Right Wing': 'ညာတောင်ပံ',
  'Left Winger': 'ဘယ်တောင်ပံ', 'Right Winger': 'ညာတောင်ပံ',
  'Forward': 'တိုက်စစ်မှူး', 'Striker': 'တိုက်စစ်မှူး',
  'Centre Forward': 'တိုက်စစ်မှူး', 'Center Forward': 'တိုက်စစ်မှူး',
  'Second Striker': 'တိုက်စစ်မှူး',
};
/* Sofascore photo for the player detail page. Search progressively shorter
   name forms (Alisson Becker only resolves as Alisson) and require a
   token-subset name match, disambiguated by club when several players fit. */
async function sofaPlayerPhoto(name, club) {
  await loadStaticPhotos();
  const cached = cachedSofaId(name);
  if (cached) return 'photos/' + cached + '.jpg';
  const toks = (name || '').trim().split(/\s+/).filter(Boolean);
  const queries = [];
  const addQ = (q) => { q = (q || '').trim(); if (q && !queries.includes(q)) queries.push(q); };
  addQ(name);
  if (toks.length > 2) { addQ(toks[0] + ' ' + toks[1]); addQ(toks[toks.length - 2] + ' ' + toks[toks.length - 1]); }
  if (toks.length > 1) { addQ(toks[0]); addQ(toks[toks.length - 1]); }
  const et = nameTokens(name);
  for (const q of queries.slice(0, 4)) {
    try {
      const sr = await getJSON('https://www.sofascore.com/api/v1/search/all?q=' + encodeURIComponent(q));
      const players = ((sr && sr.results) || []).filter((r) => r.type === 'player')
        .map((r) => r.entity).filter((p) => p && p.id && p.name);
      const subset = players.filter((p) => {
        const pt = nameTokens(p.name);
        return tokenSubset(et, pt) || tokenSubset(pt, et);
      });
      const clubHits = club ? subset.filter((p) => p.team && xgNameMatch(p.team.name, club)) : [];
      let hit = null;
      if (clubHits.length === 1) hit = clubHits[0];
      else if (!clubHits.length && subset.length === 1) hit = subset[0];
      else if (subset.length > 1) {
        const exact = subset.filter((p) => nameTokens(p.name).length === et.length);
        if (exact.length === 1 && (!club || !exact[0].team || xgNameMatch(exact[0].team.name, club))) hit = exact[0];
      }
      if (!hit && club) {
        // e.g. Zabi Gueu -> Patrick Zabi at the same club
        const shared = players.filter((p) => p.team && xgNameMatch(p.team.name, club)
          && nameTokens(p.name).some((t) => t.length >= 4 && et.includes(t) && !COMMON_NAME_TOKENS.has(t)));
        if (new Set(shared.map((p) => p.id)).size === 1) hit = shared[0];
      }
      if (hit) {
        try {
          const cache = sofaPhotoCache();
          cache[xgNorm(name)] = hit.id;
          localStorage.setItem('kzz-sofa-photos', JSON.stringify(cache));
        } catch (e) {}
        return 'photos/' + hit.id + '.jpg';
      }
    } catch (e) { /* try next query */ }
  }
  return '';
}

async function openPlayerDetail(pid) {
  const _seq = navPush();
  const bd = $('#modalBackdrop'), box = $('#modalBox');
  box.innerHTML = `<div class="loading">${tr('ကစားသမားအချက်အလက် ဆွဲနေသည်…', 'Loading player…')}</div>`;
  bd.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  try {
    const web = await getJSON(`https://site.web.api.espn.com/apis/common/v3/sports/soccer/all/athletes/${encodeURIComponent(pid)}`).catch(() => null);
    const a = (web && web.athlete) || null;
    const core = a ? null : await getJSON(`https://sports.core.api.espn.com/v2/sports/soccer/athletes/${encodeURIComponent(pid)}?lang=en`);
    const d = a || core;
    if (!d) throw new Error('no player');
    let posName = (d.position && (d.position.displayName || d.position.name)) || '';
    if (!posName && d.position && d.position.$ref) {
      try {
        const pd = await getJSON(d.position.$ref.replace('http:', 'https:'));
        posName = pd.displayName || pd.name || '';
      } catch (e) {}
    }
    const club = (d.team && (d.team.displayName || d.team.name)) || '';
    const clubLogo = (d.team && d.team.logos && d.team.logos[0] && d.team.logos[0].href) || '';
    const leagueSlug = (web && web.league && web.league.slug) || '';
    const seasonYear = (web && web.season && web.season.year) || new Date().getFullYear();
    let stats = null, recent = [];
    if (leagueSlug) {
      const [coreStats, gamelog] = await Promise.all([
        getJSON(`https://sports.core.api.espn.com/v2/sports/soccer/leagues/${leagueSlug}/seasons/${seasonYear}/types/1/athletes/${encodeURIComponent(pid)}/statistics`).catch(() => null),
        getJSON(`https://site.web.api.espn.com/apis/common/v3/sports/soccer/${leagueSlug}/athletes/${encodeURIComponent(pid)}/gamelog`).catch(() => null),
      ]);
      if (coreStats && coreStats.splits && coreStats.splits.categories) {
        stats = {};
        coreStats.splits.categories.forEach((c) => (c.stats || []).forEach((st) => { stats[st.name] = st.displayValue; }));
        if (!Number(stats.appearances)) stats = null;
      }
      if (gamelog) recent = parseGamelog(gamelog);
    }
    if (!stats) {
      const sc = await getJSON('scorers.json').catch(() => null);
      if (sc) {
        const mine = { totalGoals: null, goalAssists: null };
        Object.values(sc.leagues || {}).flat().forEach((x) => { if (String(x.pid) === String(pid)) mine.totalGoals = x.goals; });
        Object.values(sc.assists || {}).flat().forEach((x) => { if (String(x.pid) === String(pid)) mine.goalAssists = x.assists; });
        if (mine.totalGoals != null || mine.goalAssists != null) {
          stats = {};
          if (mine.totalGoals != null) stats.totalGoals = mine.totalGoals;
          if (mine.goalAssists != null) stats.goalAssists = mine.goalAssists;
        }
      }
    }
    if (!stats && d.statsSummary && (d.statsSummary.statistics || []).length) {
      stats = {};
      d.statsSummary.statistics.forEach((st) => { stats[st.name] = st.displayValue; });
    }
    // Current-kit photo only: Sofascore, else the jersey placeholder.
    // ESPN/Wikipedia headshots are often old-kit, so they are not used.
    const photoUrl = await sofaPlayerPhoto(d.displayName || d.fullName || '', club);
    if (_seq !== window._viewSeq) return;
    box.innerHTML = playerDetailHtml(d, posName, photoUrl, { club, clubLogo, stats, recent, leagueName: (web && web.league && web.league.name) || '', seasonLabel: (d.statsSummary && d.statsSummary.displayName) || (web && web.season && web.season.displayName) || '' });
  } catch (e) {
    box.innerHTML = `<div class="error">${tr('အချက်အလက် ဆွဲမရသေးပါ။', 'Could not load player.')}<br><button onclick="closeModal()">${tr('ပိတ်မယ်', 'Close')}</button></div>`;
  }
}
function parseGamelog(g) {
  const out = [];
  try {
    const events = g.events || {};
    const seasons = g.seasonTypes || [];
    const rows = [];
    seasons.forEach((st) => (st.categories || []).forEach((c) => (c.events || []).forEach((ev) => rows.push(ev))));
    rows.slice(0, 10).forEach((ev) => {
      const meta = events[ev.eventId] || {};
      const stats = {};
      (g.names || []).forEach((n, i) => { stats[n] = (ev.stats || [])[i]; });
      out.push({
        date: (meta.gameDate || '').slice(0, 10),
        opp: (meta.opponent && (meta.opponent.displayName || meta.opponent.abbreviation)) || '',
        score: meta.score || '',
        result: meta.gameResult || '',
        goals: stats.totalGoals, assists: stats.goalAssists, minutes: stats.minutes,
      });
    });
  } catch (e) {}
  return out.filter((r) => r.opp || r.date);
}
function playerDetailHtml(d, posName, photoUrl, extra) {
  extra = extra || {};
  const nm = d.displayName || d.fullName || '–';
  const jersey = d.jersey || '–';
  const age = d.age || '–';
  const dob = d.displayDOB || (d.dateOfBirth ? d.dateOfBirth.slice(0, 10) : '–');
  const height = d.displayHeight || '–';
  const weight = d.displayWeight || '–';
  const nation = d.citizenship || '–';
  const flagImg = d.flag && d.flag.href ? `<img src="${esc(d.flag.href)}" alt="" class="player-flag" onerror="this.style.display='none'">` : '';
  const photoHtml = photoUrl ? `<img src="${esc(photoUrl)}" alt="${esc(nm)}" class="player-photo" onerror="this.style.display='none'">` : `<div class="player-jersey">${esc(String(jersey))}</div>`;
  const posMm = LANG === 'en' ? esc(posName || '–') : (POS_MM_FULL[posName] ? `${esc(POS_MM_FULL[posName])} (${esc(posName)})` : esc(posName || '–'));
  const st = Object.assign({}, extra.stats || {});
  if (!/goalkeeper/i.test(posName || '')) { delete st.cleanSheet; delete st.saves; delete st.goalsConceded; }
  const statDefs = [
    ['appearances', tr('ပွဲထွက်', 'Appearances')], ['starts', tr('အစောပိုင်းလူစာရင်း', 'Starts')], ['subIns', tr('အစားဝင်', 'Sub on')],
    ['minutes', tr('မိနစ်', 'Minutes')], ['totalGoals', tr('ဂိုး', 'Goals')], ['goalAssists', 'Assist'],
    ['penaltyKickGoals', tr('ပင်နယ်တီဂိုး', 'Penalty goals'), 1], ['headedGoals', tr('ခေါင်းတိုက်ဂိုး', 'Headed goals'), 1],
    ['totalShots', tr('ကန်ချက်', 'Shots')], ['shotsOnTarget', tr('ဂိုးပေါက်တည့်', 'On target')],
    ['shotAssists', tr('အခွင့်အရေး ဖန်တီး', 'Chances created'), 1], ['bigChanceCreated', tr('အခွင့်အရေး အကြီးစား', 'Big chances created'), 1],
    ['touches', tr('ဘောလုံးထိချက်', 'Touches'), 1], ['totalPasses', tr('ပေးပို့မှု', 'Passes'), 1],
    ['passPct', tr('ပေးပို့ တိကျချက်', 'Pass accuracy'), 1, 'pct'], ['duelsWon', tr('ယှဉ်ပြိုင် အနိုင်', 'Duels won'), 1],
    ['effectiveTackles', tr('ဖြတ်ယူ အနိုင်', 'Tackles won'), 1], ['interceptions', tr('ကြားဖြတ်ယူ', 'Interceptions'), 1],
    ['recoveries', tr('ဘောလုံးပြန်ရ', 'Recoveries'), 1], ['foulsCommitted', tr('ပြစ်ဒဏ်', 'Fouls'), 1],
    ['foulsSuffered', tr('ပြစ်ဒဏ်ခံရ', 'Fouled'), 1], ['offsides', tr('အော့ဖ်ဆိုဒ်', 'Offsides'), 1],
    ['yellowCards', tr('အဝါကတ်', 'Yellow cards')], ['redCards', tr('အနီကတ်', 'Red cards')],
    ['cleanSheet', 'Clean Sheet', 1], ['saves', tr('ကာကွယ်မှု', 'Saves'), 1],
    ['goalsConceded', tr('ပေးဂိုး', 'Goals conceded'), 1],
  ];
  const fmtStat = (k, v, kind) => {
    if (kind === 'pct') { const n = parseFloat(v); return Number.isNaN(n) ? v : Math.round(n <= 1 ? n * 100 : n) + '%'; }
    return v;
  };
  const statCells = statDefs.filter(([k, label, onlyPos]) => st[k] != null && st[k] !== '' && (!onlyPos || Number(st[k]) > 0)).map(([k, label, onlyPos, kind]) =>
    `<div><span>${label}</span><b>${esc(fmtStat(k, st[k], kind))}</b></div>`).join('');
  const per90 = (() => {
    const mins = Number(st.minutes) || 0;
    if (!mins) return '';
    const g90 = ((Number(st.totalGoals) || 0) / mins * 90).toFixed(2);
    const a90 = ((Number(st.goalAssists) || 0) / mins * 90).toFixed(2);
    const ga = (Number(st.totalGoals) || 0) + (Number(st.goalAssists) || 0);
    const mpg = Number(st.totalGoals) ? Math.round(mins / Number(st.totalGoals)) : null;
    return `<div><span>⚽+🅰️ G+A</span><b>${ga}</b></div>`
      + `<div><span>${tr('ဂိုး / ၉၀ မိနစ်', 'Goals per 90')}</span><b>${g90}</b></div><div><span>Assist / 90</span><b>${a90}</b></div>`
      + (mpg ? `<div><span>${tr('ဂိုးတစ်ဂိုး မိနစ်', 'Mins per goal')}</span><b>${mpg}</b></div>` : '');
  })();
  const statsHtml = statCells
    ? `<h4>📊 ${tr('ဒီရာသီ စာရင်း', 'Season stats')}${extra.seasonLabel ? ` (${esc(extra.seasonLabel)})` : extra.leagueName ? ` (${esc(extra.leagueName)})` : ''}</h4><div class="player-grid player-stats">${statCells}${per90}</div>`
    : '';
  const recentHtml = (extra.recent && extra.recent.length)
    ? `<h4>🕐 ${tr('နောက်ဆုံးပွဲများ', 'Recent matches')}</h4>` + extra.recent.map((r) =>
      `<div class="fm-h2h-row"><span class="fm-h2h-date">${esc(r.date)}</span><span class="fm-h2h-match">vs ${esc(r.opp)} <b>${esc(r.score)}</b>${r.result ? ` (${esc(r.result)})` : ''}${r.goals && Number(r.goals) ? ` ⚽${esc(r.goals)}` : ''}${r.assists && Number(r.assists) ? ` 🅰️${esc(r.assists)}` : ''}</span></div>`).join('')
    : '';
  return `
    <div class="modal-head">
      <div class="player-head">
        ${photoHtml}
        <div>
          <div class="player-name">${esc(nm)}</div>
          <div class="player-nation">${flagImg}<span>${esc(nation)}</span></div>
          <div class="player-pos">${posMm}</div>
          ${extra.club ? `<div class="player-club">${extra.clubLogo ? `<img src="${esc(crestUrl(extra.clubLogo, 64))}" decoding="async" alt="" class="player-club-logo" onerror="this.style.display='none'">` : ''}${esc(extra.club)}</div>` : ''}
        </div>
      </div>
      <button class="modal-close" onclick="closeModal()">✕ ${tr('ပိတ်မယ်', 'Close')}</button>
    </div>
    <div class="player-grid">
      <div><span>⚽ ${tr('ကစားတဲ့နေရာ', 'Position')}</span><b>${posMm}</b></div>
      <div><span>🎂 ${tr('အသက်', 'Age')}</span><b>${esc(String(age))}</b></div>
      <div><span>📅 ${tr('မွေးနေ့', 'Born')}</span><b>${esc(dob)}</b></div>
      <div><span>📏 ${tr('အရပ်', 'Height')}</span><b>${esc(height)}</b></div>
      <div><span>⚖️ ${tr('ကိုယ်အလေးချိန်', 'Weight')}</span><b>${esc(weight)}</b></div>
      <div><span>👕 ${tr('နံပါတ်', 'Number')}</span><b>${esc(String(jersey))}</b></div>
      <div><span>🌍 ${tr('နိုင်ငံ', 'Nationality')}</span><b>${esc(nation)}</b></div>
      ${extra.club ? `<div><span>🏟 ${tr('အသင်း', 'Club')}</span><b>${esc(extra.club)}</b></div>` : ''}
    </div>
    ${statsHtml}${recentHtml}`;
}
window.openPlayerDetail = openPlayerDetail;

/* ---------- favorites ---------- */

async function populateFavSelect() {
  const sel = $('#favSelect');
  if (!sel) return;
  sel.innerHTML = `<option value="">⏳ ${tr('အသင်းစာရင်း ဆွဲနေသည်…', 'Loading teams…')}</option>`;
  let teams = [];
  // NOTE: state.league can be 'all' — not a valid ESPN slug, so ESPN team fetches are skipped in that mode (the local fallback below covers it).
  if (state.league !== 'all') {
    const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${state.league}/teams`;
    for (let attempt = 1; attempt <= 3 && !teams.length; attempt++) {
      try {
        const data = await getJSON(url);
        const raw = ((data.sports || [])[0] && (data.sports[0].leagues || [])[0] && data.sports[0].leagues[0].teams) || [];
        teams = raw.map((w) => w.team).filter(Boolean);
      } catch (e) {
        if (attempt < 3) await new Promise((r) => setTimeout(r, 1500));
      }
    }
    if (!teams.length) {
      // Fallback: team list from the standings API (different host)
      try {
        const data = await getJSON(`https://site.web.api.espn.com/apis/v2/sports/soccer/${state.league}/standings`);
        const entries = ((data.children || [])[0] && data.children[0].standings && data.children[0].standings.entries) || [];
        teams = entries.map((en) => en.team).filter(Boolean);
      } catch (e) {}
    }
  }
  if (!teams.length) {
    // Local fallback: teams_mm.json (loaded at init) lists every covered team — works in 'all' mode and whenever ESPN is unreachable.
    teams = Object.entries(TEAMS_MM)
      .map(([id, r]) => ({ id, displayName: (r && r.en) || '', abbreviation: (r && r.abbr) || '' }))
      .filter((t) => t.displayName);
  }
  if (!teams.length) {
    sel.innerHTML = `<option value="">${tr('— ရွေးပါ —', '— Select —')}</option><option value="__retry">${tr('⚠️ ဆွဲမရပါ — ပြန်ကြိုးစားရန် နှိပ်ပါ', '⚠️ Failed — tap to retry')}</option>`;
  } else {
    const opts = teams
      .sort((a, b) => (a.displayName || '').localeCompare(b.displayName || ''))
      .map((t) => {
        const rec = TEAMS_MM[t.id];
        const label = LANG === 'en' ? (t.displayName || '') : (rec && rec.mm ? `${rec.mm} (${t.abbreviation || ''})` : (t.displayName || ''));
        return `<option value="${esc(t.id)}">${isFollowed(t.id) ? '⭐ ' : ''}${esc(label)}</option>`;
      }).join('');
    sel.innerHTML = `<option value="">${tr('— အသင်း ထပ်ထည့်မယ် —', '— Add a team —')}</option>` + opts;
  }
  renderFavChips();
}
function bindFav() {
  const sel = $('#favSelect');
  if (!sel || sel.dataset.bound) return;
  sel.dataset.bound = '1';
  sel.addEventListener('change', () => {
    if (sel.value === '__retry') { populateFavSelect(); return; }
    if (sel.value && !isFollowed(sel.value)) favTeamIds.push(String(sel.value));
    saveFavs(); renderFavChips(); sel.value = '';
    loadTab();
  });
  $('#favClear').addEventListener('click', () => {
    favTeamIds = []; saveFavs(); renderFavChips();
    sel.value = '';
    loadTab();
  });
}

/* ---------- navigation ---------- */

function buildLeagues() {
  const allBtn = `<button class="league-chip${state.league === 'all' ? ' active' : ''}" data-league="all">${tr('🌍 အားလုံး', '🌍 All')}</button>`;
  const moreBtn = `<button class="league-chip league-more" onclick="openAllLeagues()">☰ ${tr('League အားလုံး', 'All leagues')}</button>`;
  $('#leagueBar').innerHTML = allBtn + LEAGUES.map((l) =>
    `<button class="league-chip${l.id === state.league ? ' active' : ''}" data-league="${l.id}">${l.icon} ${esc(leagueLabel(l))}</button>`
  ).join('') + moreBtn;
  document.querySelectorAll('.league-chip[data-league]').forEach((b) => b.addEventListener('click', () => {
    const wasActive = state.league === b.dataset.league;
    state.league = b.dataset.league;
    state.standView = 'table';
    buildLeagues();
    populateFavSelect();
    loadTab();
    if (wasActive && b.dataset.league !== 'all') openLeaguePage(b.dataset.league);
  }));
  const act = document.querySelector('#leagueBar .league-chip.active');
  if (act && state.league !== 'all') requestAnimationFrame(() => act.scrollIntoView({ inline: 'center', block: 'nearest' }));
}
/* All leagues page — grouped by country, searchable (FotMob-style) */
function openAllLeagues() {
  navPush();
  const box = $('#modalBox');
  $('#modalBackdrop').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  box.scrollTop = 0;
  box.innerHTML = `
    <div class="lg-head">
      <button class="fm-back lg-back" onclick="closeModal()" aria-label="Back">←</button>
      <div class="lg-head-txt"><div class="lg-head-name">${tr('League အားလုံး', 'All leagues')}</div>
      <div class="lg-head-sub">${LEAGUES.length} ${tr('လိဂ်', 'leagues')}</div></div>
    </div>
    <div class="alllg-search"><input id="allLgQ" type="search" placeholder="${tr('League ရှာမယ်…', 'Search leagues…')}" oninput="filterAllLeagues(this.value)"></div>
    <div id="allLgBody" class="lg-body">${allLeaguesHtml('')}</div>`;
}
window.openAllLeagues = openAllLeagues;
function allLeaguesHtml(q) {
  q = (q || '').trim().toLowerCase();
  const groups = new Map();
  LEAGUES.forEach((l) => {
    const hay = (l.name + ' ' + l.mm + ' ' + l.country + ' ' + l.countryMm).toLowerCase();
    if (q && !hay.includes(q)) return;
    const key = l.country;
    if (!groups.has(key)) groups.set(key, { meta: l, items: [] });
    groups.get(key).items.push(l);
  });
  if (!groups.size) return `<div class="empty">${tr('မတွေ့ပါ။', 'No leagues found.')}</div>`;
  return [...groups.values()].map(({ meta, items }) => `
    <div class="alllg-country">${meta.icon} ${esc(LANG === 'en' ? meta.country : meta.countryMm)}</div>
    <div class="lg-card alllg-card">${items.map((l) => `
      <button class="alllg-row" onclick="pickLeague('${l.id}')">
        ${l.logo ? `<img src="${esc(crestUrl(l.logo, 64))}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : `<span class="alllg-flag">${l.icon}</span>`}
        <span class="alllg-name">${esc(leagueLabel(l))}</span>
        <span class="alllg-chev">›</span>
      </button>`).join('')}</div>`).join('');
}
function filterAllLeagues(q) {
  const b = document.getElementById('allLgBody');
  if (b) b.innerHTML = allLeaguesHtml(q);
}
window.filterAllLeagues = filterAllLeagues;
function pickLeague(lg) {
  state.league = lg;
  state.standView = 'table';
  buildLeagues();
  populateFavSelect();
  loadTab();
  openLeaguePage(lg);
}
window.pickLeague = pickLeague;

/* ---------- back-button handling ----------
   Phone Back must step back inside the site (close modal/search, previous
   tab, home tab) instead of throwing the user straight out. A guard entry
   sits under the home tab: first Back there shows a toast, second Back
   within 2.5s exits. */
const VALID_TABS = ['live','today','fixtures','results','standings','predictions','news','transfers','analyses','highlights'];
let overlayDepth = 0;
let searchActive = false;
let suppressPop = false;
let lastGuardBackAt = 0;
function overlayIsOpen() {
  const bd = $('#modalBackdrop');
  const hm = document.getElementById('highlight-modal');
  return !!((bd && bd.style.display === 'flex') || (hm && hm.style.display === 'flex'));
}
function hideOverlays() {
  const bd = $('#modalBackdrop');
  if (bd) bd.style.display = 'none';
  const hm = document.getElementById('highlight-modal');
  if (hm) { hm.style.display = 'none'; hm.innerHTML = ''; }
  document.body.style.overflow = '';
}
function pushOverlayHistory() {
  if (overlayIsOpen()) return;
  try { history.pushState({ kzzOverlay: 1 }, '', location.href); overlayDepth++; } catch (e) {}
}
function closeOverlay() {
  hideOverlays();
  if (overlayDepth > 0) {
    overlayDepth--;
    suppressPop = true;
    try { history.back(); } catch (e) { suppressPop = false; }
  }
}

/* ---------- navigation stack (sheet pages: match/team/player/league) ---------- */
const NAV_STACK = [];
window._viewSeq = 0;
function navSnapshot() {
  const box = $('#modalBox');
  let lg = null;
  try { lg = JSON.parse(JSON.stringify(_lgPage || null)); } catch (e) {}
  return { html: box ? box.innerHTML : '', scroll: box ? box.scrollTop : 0, lg, league: state.league };
}
function navPush() {
  const bd = $('#modalBackdrop');
  const open = bd && bd.style.display === 'flex';
  if (open && $('#modalBox') && $('#modalBox').innerHTML.trim()) NAV_STACK.push(navSnapshot());
  else { NAV_STACK.length = 0; pushOverlayHistory(); }
  window._viewSeq++;
  return window._viewSeq;
}
function navRestore(snap) {
  const box = $('#modalBox');
  if (!box) return;
  clearInterval(window._fmDetailTimer);
  window._viewSeq++;
  if (snap.lg) { try { _lgPage = snap.lg; } catch (e) {} }
  if (snap.league) state.league = snap.league;
  box.innerHTML = snap.html;
  $('#modalBackdrop').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { box.scrollTop = snap.scroll || 0; });
  if (typeof loadAllSocial === 'function') loadAllSocial();
  if (typeof pinDetailHead === 'function') pinDetailHead();
}
function navBack() {
  clearInterval(window._fmDetailTimer);
  if (NAV_STACK.length) { navRestore(NAV_STACK.pop()); return true; }
  window._viewSeq++;
  closeOverlay();
  return false;
}
function closeAllModal() {
  clearInterval(window._fmDetailTimer);
  NAV_STACK.length = 0;
  window._viewSeq++;
  closeOverlay();
}
window.navBack = navBack;
/* APK hardware Back bridge: WebView canGoBack misses pushState overlays */
window.kzzHandleBack = function () {
  if (overlayIsOpen()) { navBack(); return true; }
  if (searchActive) { searchActive = false; loadTab(); return true; }
  return false;
};
window.closeAllModal = closeAllModal;

function showBackToast() {
  let t = document.getElementById('kzzBackToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'kzzBackToast';
    t.style.cssText = 'position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:rgba(20,20,20,0.92);color:#fff;padding:10px 18px;border-radius:999px;font-size:14px;z-index:10000;pointer-events:none;white-space:nowrap;';
    document.body.appendChild(t);
  }
  t.textContent = tr('ထွက်ဖို့ Back ကို ထပ်နှိပ်ပါ', 'Press Back again to exit');
  t.style.display = 'block';
  clearTimeout(t._hideTimer);
  t._hideTimer = setTimeout(() => { t.style.display = 'none'; }, 2200);
}
window.addEventListener('popstate', (e) => {
  if (suppressPop) { suppressPop = false; return; }
  if (overlayIsOpen()) {
    if (NAV_STACK.length) { navRestore(NAV_STACK.pop()); try { history.pushState({ kzzOverlay: 1 }, '', location.href); } catch (err) {} return; }
    overlayDepth = Math.max(0, overlayDepth - 1); hideOverlays(); return;
  }
  if (searchActive) { searchActive = false; loadTab(); return; }
  if (e.state && e.state.kzzGuard) {
    const now = Date.now();
    if (now - lastGuardBackAt < 2500) { try { history.back(); } catch (err) {} return; }
    lastGuardBackAt = now;
    showBackToast();
    try { history.pushState({ kzzRoot: 1 }, '', '#today'); } catch (err) {}
  }
});

/* Phase 1 FotMob-style nav: 5 bottom-nav groups, sub-tabs as chips.
   state.tab values and render functions are unchanged. */
const TAB_GROUPS = {
  matches: ['live', 'today', 'fixtures', 'results'],
  standings: ['standings'],
  news: ['news', 'transfers', 'analyses'],
  highlights: ['highlights'],
  predictions: ['predictions'],
};
function subtabLabel(t) {
  const L = {
    live: ['🔴 Live', '🔴 Live'], today: ['📅 ဒီနေ့', '📅 Today'],
    fixtures: ['ပွဲစဉ်', 'Fixtures'], results: ['✅ ရလဒ်', '✅ Results'],
    news: ['📰 သတင်း', '📰 News'], transfers: ['🔄 အပြောင်းအရွှေ့', '🔄 Transfers'],
    analyses: ['📝 သုံးသပ်ချက်', '📝 Analysis'],
  };
  const v = L[t]; return v ? tr(v[0], v[1]) : t;
}
const lastGroupTab = { matches: 'today', news: 'news' };
function groupOfTab(tab) {
  for (const g of Object.keys(TAB_GROUPS)) if (TAB_GROUPS[g].includes(tab)) return g;
  return 'matches';
}
const tabScroll = {};
function scrollEl() { return document.getElementById('scrollArea'); }
function scrollYNow() { const el = scrollEl(); return el ? el.scrollTop : window.scrollY; }
function scrollToY(y, smooth) { const el = scrollEl(); if (el) el.scrollTo({ top: y, behavior: smooth ? 'smooth' : 'auto' }); else window.scrollTo(0, y); }
function goTab(tab) {
  tabScroll[state.tab] = scrollYNow();
  state.tab = tab; searchActive = false;
  if (tab === 'live') { state.liveOnly = true; state.matchDay = 0; }
  else if (tab === 'today') { state.liveOnly = false; state.matchDay = 0; }
  else if (tab === 'fixtures') { state.liveOnly = false; state.matchDay = 1; }
  else if (tab === 'results') { state.liveOnly = false; state.matchDay = -1; }
  try { location.hash = state.tab; } catch (e) {}
  buildTabs();
  requestAnimationFrame(() => loadTab());
}
function buildTabs() {
  const group = groupOfTab(state.tab);
  if (lastGroupTab[group] !== undefined) lastGroupTab[group] = state.tab;
  document.querySelectorAll('.bnav-item').forEach((b) => {
    b.classList.toggle('active', b.dataset.group === group);
    b.onclick = () => {
      const g = b.dataset.group;
      const target = lastGroupTab[g] || TAB_GROUPS[g][0];
      if (target === state.tab) { scrollToY(0, true); return; }
      goTab(target);
    };
  });
  const bar = document.getElementById('subTabBar');
  if (!bar) return;
  if (group === 'matches') {
    bar.style.display = '';
    bar.innerHTML = `<button class="fm-livepill${state.liveOnly ? ' active' : ''}" onclick="fmToggleLive()"><span class="fm-livedot"></span>Live</button>` + fmDateStripHtml();
    requestAnimationFrame(() => { const a = bar.querySelector('.fm-date.active'); if (a) a.scrollIntoView({ inline: 'center', block: 'nearest' }); });
    return;
  }
  const subs = TAB_GROUPS[group];
  if (!subs || subs.length < 2) { bar.innerHTML = ''; bar.style.display = 'none'; return; }
  bar.style.display = '';
  bar.innerHTML = subs.map((t) =>
    `<button class="subtab-chip${t === state.tab ? ' active' : ''}" data-tab="${t}">${subtabLabel(t)}</button>`
  ).join('');
  bar.querySelectorAll('.subtab-chip').forEach((b) => {
    b.onclick = () => { if (b.dataset.tab !== state.tab) goTab(b.dataset.tab); };
  });
}

function armAutoRefresh() {
  if (state.timer) { clearInterval(state.timer); state.timer = null; }
  if (state.chatTimer) { clearInterval(state.chatTimer); state.chatTimer = null; }
  armClockTicker(false);
  if (['live', 'today', 'fixtures', 'results'].includes(state.tab)) {
    armClockTicker(true);
    const t = state.tab;
    state.timer = setInterval(() => { if (state.tab === t && !document.hidden) loadTab(true); }, t === 'live' ? 15000 : 60000);
  }
}

/* ---------- reminders ---------- */
function toggleReminder(matchId, title, dateStr) {
  if (!('Notification' in window)) { alert(tr('ဒီ browser က notification မရဘူး', 'This browser does not support notifications')); return; }
  const key = 'kzz-remind-' + matchId;
  if (localStorage.getItem(key)) {
    localStorage.removeItem(key);
    alert(tr('သတိပေးချက် ပိတ်လိုက်ပြီ', 'Reminder off'));
    return;
  }
  const go = () => {
    localStorage.setItem(key, JSON.stringify({title: title, date: dateStr}));
    alert(tr('🔔 ပွဲစခါနီး ၁၅ မိနစ် သတိပေးမယ်!', '🔔 We will remind you 15 minutes before kickoff!'));
    scheduleReminders();
  };
  if (Notification.permission === 'granted') go();
  else Notification.requestPermission().then(p => { if (p === 'granted') go(); else alert(tr('Notification ခွင့်မပြုလို့ သတိပေးလို့မရဘူး', 'Notifications are blocked, so we cannot remind you')); });
}
function scheduleReminders() {
  // Check every minute for upcoming matches
  setInterval(() => {
    if (Notification.permission !== 'granted') return;
    const now = Date.now();
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith('kzz-remind-')) continue;
      try {
        const r = JSON.parse(localStorage.getItem(k));
        const matchTime = new Date(r.date).getTime();
        const diff = matchTime - now;
        // 15 min before AND not yet notified
        if (diff > 0 && diff < 15 * 60 * 1000 && !r.notified) {
          new Notification(tr('⚽ ပွဲ စတော့မယ်!', '⚽ Match starting soon!'), {body: r.title + tr(' — ၁၅ မိနစ် အလို', ' — in 15 minutes')});
          r.notified = true;
          localStorage.setItem(k, JSON.stringify(r));
        }
        // Clean up old reminders (2h after match)
        if (diff < -2 * 60 * 60 * 1000) localStorage.removeItem(k);
      } catch (e) {}
    }
  }, 60000);
}
window.toggleReminder = toggleReminder;
// Start reminder checker on load
setTimeout(scheduleReminders, 5000);

/* ---------- poll ---------- */
async function renderPoll() {
  const content = document.getElementById('content');
  // Get active poll (latest)
  const polls = await sbGet('polls?order=created_at.desc&limit=1');
  const poll = (polls && polls[0]) || null;
  if (!poll) {
    content.innerHTML = `<h2 class="section-title">🏆 ${tr('မဲ', 'Poll')}</h2><div class="empty">${tr('မဲ မရှိသေးပါ။', 'No poll yet.')}</div>`;
    return;
  }
  const votes = await sbGet('poll_votes?poll_id=eq.' + poll.id);
  const counts = {};
  (votes || []).forEach(v => { counts[v.option] = (counts[v.option] || 0) + 1; });
  const total = (votes || []).length;
  const myVote = localStorage.getItem('kzz-poll-' + poll.id);
  const options = poll.options || [];
  const emojis = ['🔴', '🔵', '🟢', '🟡', '🟠', '🟣'];
  let html = `<h2 class="section-title">🏆 ${esc(poll.question)}</h2>`;
  html += `<div class="poll-cards">`;
  options.forEach((opt, i) => {
    const c = counts[i] || 0;
    const pct = total ? Math.round(c / total * 100) : 0;
    const voted = myVote == String(i);
    html += `<div class="poll-card${voted ? ' voted' : ''}" onclick="votePoll('${poll.id}',${i})">
      <div class="poll-card-emoji">${emojis[i % emojis.length]}</div>
      <div class="poll-card-name">${esc(opt)}</div>
      ${total ? `<div class="poll-card-pct">${pct}%</div><div class="poll-card-votes">${c} ${tr('မဲ', 'votes')}</div>` : `<div class="poll-card-vote-btn">${tr('မဲပေး', 'Vote')}</div>`}
      ${voted ? `<div class="poll-card-check">✅</div>` : ''}
    </div>`;
  });
  html += `</div><div class="poll-total">${tr('စုစုပေါင်း မဲ:', 'Total votes:')} ${total}</div>`;
  content.innerHTML = html;
}
async function votePoll(pollId, option) {
  if (localStorage.getItem('kzz-poll-' + pollId)) { alert(tr('မဲ ပေးပြီးသားပါ!', 'You already voted!')); return; }
  await sbPost('poll_votes', {poll_id: pollId, option: option});
  localStorage.setItem('kzz-poll-' + pollId, String(option));
  renderPoll();
}
window.votePoll = votePoll;

/* ---------- head-to-head ---------- */
async function renderH2H() {
  const content = document.getElementById('content');
  // Get teams from standings
  let teams = [];
  try {
    const data = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${state.league}/standings`);
    const entries = data?.children?.[0]?.standings?.entries || [];
    teams = entries.map(e => ({id: e.team.id, name: e.team.displayName})).sort((a,b) => a.name.localeCompare(b.name));
  } catch (e) {}
  let html = `<h2 class="section-title">⚔️ ${tr('Head-to-Head ယှဉ်ပြ', 'Head-to-Head')}</h2>
  <div class="h2h-box">
    <div class="h2h-select">
      <select id="h2hTeam1"><option value="">${tr('အသင်း ၁ ရွေး', 'Team 1')}</option>${teams.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>
      <select id="h2hTeam2"><option value="">${tr('အသင်း ၂ ရွေး', 'Team 2')}</option>${teams.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>
      <button class="share-btn" onclick="loadH2H()">${tr('ယှဉ်မယ်', 'Compare')}</button>
    </div>
    <div class="h2h-result" id="h2hResult"><div style="color:#888">${tr('အသင်း ၂ သင်း ရွေးပြီး "ယှဉ်မယ်" နှိပ်ပါ', 'Pick two teams and tap Compare')}</div></div>
  </div>`;
  content.innerHTML = html;
}
async function loadH2H() {
  const t1 = document.getElementById('h2hTeam1').value;
  const t2 = document.getElementById('h2hTeam2').value;
  const resEl = document.getElementById('h2hResult');
  if (!t1 || !t2) { resEl.innerHTML = `<div style="color:#f66">${tr('အသင်း ၂ သင်း လုံး ရွေးပါ', 'Pick both teams')}</div>`; return; }
  if (t1 === t2) { resEl.innerHTML = `<div style="color:#f66">${tr('မတူတဲ့ အသင်း ၂ သင်း ရွေးပါ', 'Pick two different teams')}</div>`; return; }
  resEl.innerHTML = `<div style="color:#888">${tr('ရှာနေတယ်...', 'Searching...')}</div>`;
  try {
    // Get recent matches for both teams and find head-to-head
    const [d1, d2] = await Promise.all([
      getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${state.league}/teams/${t1}/schedule`).catch(() => null),
      getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${state.league}/teams/${t2}/schedule`).catch(() => null)
    ]);
    const name1 = document.getElementById('h2hTeam1').selectedOptions[0].text;
    const name2 = document.getElementById('h2hTeam2').selectedOptions[0].text;
    // Find matches between these two teams from team 1's schedule
    const h2h = [];
    (d1?.events || []).forEach(e => {
      const comp = e.competitions?.[0];
      if (!comp) return;
      const teams = comp.competitors || [];
      const ids = teams.map(t => t.id);
      if (ids.includes(t1) && ids.includes(t2) && comp.status?.type?.completed) {
        const home = teams.find(t => t.homeAway === 'home');
        const away = teams.find(t => t.homeAway === 'away');
        h2h.push({
          date: e.date,
          home: home?.team?.displayName || '?',
          away: away?.team?.displayName || '?',
          hs: home?.score ?? '?',
          as: away?.score ?? '?'
        });
      }
    });
    h2h.sort((a,b) => new Date(b.date) - new Date(a.date));
    if (!h2h.length) {
      resEl.innerHTML = `<div style="color:#888">${esc(name1)} vs ${esc(name2)} — ${tr('တွေ့ဆုံမှု မရှိပါ (ဒီရာသီ)', 'no meetings this season')}</div>`;
    } else {
      let w1 = 0, w2 = 0, d = 0;
      h2h.forEach(m => {
        const t1IsHome = m.home === name1;
        const s1 = t1IsHome ? parseInt(m.hs) : parseInt(m.as);
        const s2 = t1IsHome ? parseInt(m.as) : parseInt(m.hs);
        if (s1 > s2) w1++; else if (s2 > s1) w2++; else d++;
      });
      resEl.innerHTML = `
        <div style="text-align:center;margin-bottom:12px;font-size:16px">
          <b>${esc(name1)}</b> ${w1} - ${d} - ${w2} <b>${esc(name2)}</b><br>
          <small style="color:var(--muted)">${tr('နိုင် - သရေ - နိုင်', 'Win - Draw - Win')}</small>
        </div>
        ${h2h.slice(0, 10).map(m => {
          const dt = new Date(m.date).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'});
          return `<div class="h2h-match"><span>${esc(m.home)} vs ${esc(m.away)}</span><span class="h2h-score">${m.hs} - ${m.as}</span><small>${dt}</small></div>`;
        }).join('')}`;
    }
  } catch (e) {
    resEl.innerHTML = `<div style="color:#f66">${tr('ဒေတာ ဆွဲမရဘူး', 'Could not load data')}</div>`;
  }
}
window.loadH2H = loadH2H;

/* ---------- chat ---------- */
async function renderChat() {
  const content = document.getElementById('content');
  const msgs = await sbGet('chat_messages?order=created_at.desc&limit=50');
  const list = (msgs || []).reverse();
  let html = `<h2 class="section-title">💬 ${tr('စကားဝိုင်း', 'Chat')}</h2>
  <div class="chat-box"><div class="chat-list" id="chatList">`;
  if (!list.length) html += `<div style="color:#888">${tr('စကား မရှိသေးပါ — ပထမဆုံး ပြောလိုက်ပါ!', 'No messages yet — say hello!')}</div>`;
  else html += list.map(m => {
    const d = new Date(m.created_at);
    const t = d.toLocaleString('en-GB', {timeZone: 'Asia/Yangon', hour: '2-digit', minute: '2-digit'});
    return `<div class="chat-msg"><b>${esc(m.name || 'Anonymous')}</b> <small>${t}</small><br>${esc(m.text)}</div>`;
  }).join('');
  html += `</div><div class="chat-form">
    <input type="text" id="chatName" placeholder="${tr('နာမည်', 'Name')}" maxlength="30" style="width:100px">
    <input type="text" id="chatText" placeholder="${tr('စကားပြောမယ်...', 'Type a message...')}" maxlength="300">
    <button class="share-btn" onclick="sendChat()">${tr('ပို့မယ်', 'Send')}</button>
  </div></div>`;
  content.innerHTML = html;
  const cl = document.getElementById('chatList');
  if (cl) cl.scrollTop = cl.scrollHeight;
  // Auto-refresh chat every 10s
  if (state.chatTimer) clearInterval(state.chatTimer);
  state.chatTimer = setInterval(() => { if (state.tab === 'chat') renderChat(); }, 10000);
}
async function sendChat() {
  const nameEl = document.getElementById('chatName');
  const textEl = document.getElementById('chatText');
  const text = (textEl.value || '').trim();
  if (!text) return;
  const name = (nameEl.value || '').trim() || 'Anonymous';
  localStorage.setItem('kzz-chat-name', name);
  await sbPost('chat_messages', {name: name, text: text});
  textEl.value = '';
  renderChat();
}
window.sendChat = sendChat;

async function loadTab(quiet) {
  buildTabs();
  const hasContent = content.innerHTML.trim() && !content.querySelector('.loading');
  if (!quiet && !hasContent) showLoading();
  if (!quiet && hasContent) content.classList.add('content-loading');
  const keepY = quiet ? scrollYNow() : (tabScroll[state.tab] || 0);
  armAutoRefresh();
  try {
    if (state.tab === 'live') await renderLive();
    else if (state.tab === 'today') await renderToday();
    else if (state.tab === 'fixtures') await renderFixtures();
    else if (state.tab === 'results') await renderResults();
    else if (state.tab === 'lineups') await renderLineups();
    else if (state.tab === 'standings') await renderStandings();
    else if (state.tab === 'predictions') await renderPredictions();
    else if (state.tab === 'news') await renderNews();
    else if (state.tab === 'transfers') await renderTransfers();
    else if (state.tab === 'analyses') await renderAnalyses();
    else if (state.tab === 'highlights') await renderHighlights();
    else if (state.tab === 'scorers') await renderScorersTab();
  } catch (e) {
    if (!quiet) showError();
  }
  content.classList.remove('content-loading');
  if (keepY) scrollToY(keepY);
  else if (!quiet) scrollToY(0);
}

/* ---------- today: live + today's fixtures + today's results, one screen ---------- */
async function renderToday() { return renderMatches(); }
/* ---------- transfers ---------- */
function transferFeeHtml(n) {
  const fee = (LANG === 'en' ? (n.fee_en || n.fee || n.transfer_fee) : (n.fee_mm || n.fee || n.transfer_fee)) || '';
  if (!fee) return '';
  return `<span class="fee-chip">💰 ${tr('အပြောင်းအရွှေ့ကြေး', 'Fee')} ${esc(fee)}</span>`;
}
async function renderTransfers() {
  let data = null;
  try { data = await getJSON('transfers.json'); } catch (e) {}
  const items = (data && data.transfers) || [];
  const shown = state.league === 'all' ? items : items.filter((n) => { const ls = leaguesOfText([n.title_mm, n.body_mm, n.title_en, n.body_en].filter(Boolean).join(' ')); return ls.size === 0 || ls.has(state.league); });
  let html = `<h2 class="section-title">🔄 ${tr('အပြောင်းအရွှေ့ သတင်းများ', 'Transfer news')} (${leagueName()})</h2>`;
  if (!shown.length) {
    html += `<div class="empty">${items.length ? tr('ရွေးထားတဲ့ လိဂ်အတွက် အပြောင်းအရွှေ့ သတင်း မရှိသေးပါ။', 'No transfer news for this league yet.') : tr('အပြောင်းအရွှေ့ သတင်း မရှိသေးပါ။', 'No transfer news yet.')}</div>`;
  } else {
    html += shown.map((n) => {
      const nTitle = contentField(n, 'title_mm', ['title_en', 'title']);
      const body = esc(contentField(n, 'body_mm', ['body_en', 'body'])).replace(/\n/g, '<br>');
      const when = n.published ? esc(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(n.published))) : '';
      return `
      <article class="news-card">
        ${n.image ? `<img class="news-img" width="800" height="450" src="${esc(n.image)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
        <div class="news-body">
          <h3 class="news-title">${esc(nTitle)}</h3>
          <div class="news-text">${body}</div>
          <div class="news-meta">🔄 ${esc(n.source || '')}${when ? ' • ' + when : ''}${n.published ? ' • ' + relTime(n.published) : ''}${n.fb_url ? ` • <a href="${esc(n.fb_url)}" target="_blank" rel="noopener">${tr('Facebook မှာ ကြည့်ရန်', 'View on Facebook')}</a>` : ''}</div>
          ${socialButtons(n.id || '', nTitle)}
        </div>
      </article>`;
    }).join('');
  }
  content.innerHTML = html;
  stamp();
  loadAllSocial();
}

/* ---------- global team search ---------- */
async function fetchMerged(ds) {
  const leagues = state.league === 'all' ? CORE_LEAGUES : LEAGUES.filter((l) => l.id === state.league);
  const results = await Promise.all(leagues.map(l =>
    getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${l.id}/scoreboard?dates=${ds}`).catch(() => null)
  ));
  const events = [];
  results.forEach((r, i) => { if (r && r.events) r.events.forEach(e => { EVENT_LEAGUE[e.id] = leagues[i].id; events.push(e); }); });
  return events;
}
async function doSearch(q) {
  q = (q || '').trim();
  if (q.length < 2) {
    content.innerHTML = `<h2 class="section-title">🔍 ${tr('ရှာဖွေမှု', 'Search')}</h2><div class="empty">${tr('အသင်းအမည် အနည်းဆုံး ၂ လုံး ရိုက်ပါ။', 'Type at least 2 letters of a team name.')}</div>`;
    return;
  }
  if (!searchActive) { try { history.pushState({ kzzSearch: 1 }, '', location.href); } catch (e) {} searchActive = true; }
  showLoading(tr('ရှာနေသည်…', 'Searching…'));
  const ql = q.toLowerCase();
  const days = [];
  for (let i = -4; i <= 7; i++) days.push(yyyymmdd(new Date(Date.now() + i * 86400000)));
  const boards = await Promise.all(days.map(ds => fetchMerged(ds).catch(() => [])));
  const seen = new Set(); const matches = [];
  boards.forEach(evts => evts.forEach(e => {
    const m = parseMatch(e);
    if (seen.has(m.id)) return;
    const hay = (((m.home && (m.home.full + ' ' + m.home.name + ' ' + m.home.abbr)) || '') + ' ' + ((m.away && (m.away.full + ' ' + m.away.name + ' ' + m.away.abbr)) || '') + ' ' + teamMm(m.home) + ' ' + teamMm(m.away)).toLowerCase();
    if (hay.includes(ql)) { seen.add(m.id); matches.push(m); }
  }));
  matches.sort((a, b) => new Date(a.date) - new Date(b.date));
  try {
    const rec = JSON.parse(localStorage.getItem('kzz-recent-search') || '[]').filter((x) => x.toLowerCase() !== ql);
    rec.unshift(q);
    localStorage.setItem('kzz-recent-search', JSON.stringify(rec.slice(0, 6)));
  } catch (e) {}
  const leagueHits = LEAGUES.filter((l) => l.name.toLowerCase().includes(ql) || l.mm.includes(q));
  let playersHtml = '';
  try {
    const sc = await getJSON('scorers.json');
    const seenP = new Set(); const hits = [];
    const scan = (obj, label) => {
      Object.values(obj || {}).forEach((rows) => (rows || []).forEach((r) => {
        if (r.player && r.player.toLowerCase().includes(ql) && r.pid && !seenP.has(r.pid)) { seenP.add(r.pid); hits.push(r); }
      }));
    };
    scan(sc && sc.leagues); scan(sc && sc.assists);
    if (hits.length) {
      playersHtml = `<h3 class="search-sec">👤 ${tr('ကစားသမားများ', 'Players')}</h3>` + hits.slice(0, 8).map((r) =>
        `<button class="search-player" onclick="openPlayerDetail('${esc(r.pid)}')"><span>${esc(r.player)}</span><small>${esc(r.team || '')}</small></button>`).join('');
    }
  } catch (e) {}
  const leaguesHtml = leagueHits.length
    ? `<h3 class="search-sec">🏆 ${tr('လိဂ်များ', 'Leagues')}</h3>` + leagueHits.map((l) =>
      `<button class="search-player" onclick="openLeagueTable('${l.id}')"><span>${l.icon} ${esc(leagueLabel(l))}</span><small>${tr('အဆင့်ဇယား', 'Table')}</small></button>`).join('')
    : '';
  if (!matches.length && !playersHtml && !leaguesHtml) {
    content.innerHTML = `<h2 class="section-title">"${esc(q)}"</h2><div class="empty">${tr('မတွေ့ပါ။<br>အင်္ဂလိပ်အမည် (ဥပမာ Arsenal) နဲ့ ထပ်စမ်းကြည့်ပါ။', 'Nothing found.<br>Try the English name (e.g. Arsenal).')}</div>`;
  } else {
    content.innerHTML = `<h2 class="section-title">"${esc(q)}"</h2>${leaguesHtml}${playersHtml}` +
      (matches.length ? `<h3 class="search-sec">⚽ ${tr('ပွဲများ', 'Matches')} (${matches.length})</h3>` + matches.map(matchCard).join('') : '');
  }
  stamp();
}
window.doSearch = doSearch;

try {
  const h = (location.hash || '').replace('#', '');
  if (VALID_TABS.includes(h)) { state.tab = h; if (h === 'live') state.liveOnly = true; if (h === 'fixtures') state.matchDay = 1; if (h === 'results') state.matchDay = -1; }
  history.replaceState({ kzzGuard: 1 }, '', '#today');
  history.pushState({ kzzRoot: 1 }, '', '#today');
  if (state.tab !== 'today') history.pushState(null, '', '#' + state.tab);
} catch (e) {}
window.addEventListener('hashchange', () => {
  try {
    let h = (location.hash || '').replace('#', '');
    if (!VALID_TABS.includes(h)) h = 'today';
    if (h !== state.tab) { goTab(h); }
  } catch (e) {}
});
buildLeagues();
buildTabs();
applyStaticLang();
window.loadTab = loadTab;
window.openMatchDetail = openMatchDetail;
window.closeModal = closeModal;
window.setStandView = setStandView;
$('#modalBackdrop').addEventListener('click', (e) => { if (e.target.id === 'modalBackdrop') closeAllModal(); });

function showUpdateBanner() {
  if ($('#updateBanner')) return;
  const b = document.createElement('div');
  b.id = 'updateBanner';
  b.innerHTML = `✨ ${tr('version အသစ် ထွက်ပြီ!', 'New version available!')} <button onclick="location.reload()">${tr('အပ်ဒိတ်လုပ်မယ်', 'Update')}</button>`;
  document.body.prepend(b);
}

(async function init() {
  /* Perf: fetch both in parallel (was sequential — first paint waited
     two round trips). Both optional; English fallback on failure. */
  await Promise.all([
    getJSON('teams_mm.json').then((d) => {
      if (d && d.teams) {
        TEAMS_MM = d.teams;
        Object.values(TEAMS_MM).forEach((r) => {
          if (r.en && r.mm) TEAM_MM_BY_NAME[r.en.toLowerCase()] = r.mm;
        });
      }
    }).catch(() => {}),
    getJSON('team_info.json').then((ti) => { if (ti) TEAM_INFO = ti; }).catch(() => {}),
  ]);
  bindFav();
  applyStaticLang();
  if (!navigator.onLine) showOfflineBanner(true);
  renderFavChips();
  populateFavSelect();
  loadTab();
  try {
    const av = $('#appVer');
    if (av) av.textContent = 'v' + APP_VERSION;
  } catch (e) {}
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      const checkUpdate = () => { try { reg.update(); } catch (e) {} };
      reg.addEventListener('updatefound', () => {
        const sw = reg.installing;
        if (!sw) return;
        sw.addEventListener('statechange', () => {
          if (sw.state === 'installed' && navigator.serviceWorker.controller) showUpdateBanner();
        });
      });
      setInterval(checkUpdate, 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });
    }).catch(() => {});
  }
})();


/* ===== pull-to-refresh (Zaw 2026-12-21) =====
   Pull down at the top of #scrollArea: league/subtab bars, search and
   content slide down and the green spinner circle is revealed BELOW the
   KZZ Football Live header (header stays put), following the
   finger with rubber-band resistance; release past the threshold soft-
   refreshes the current tab (caches cleared, scroll position kept). */
(function initPullToRefresh() {
  const area = document.getElementById('scrollArea');
  if (!area) return;
  const ptr = document.createElement('div');
  ptr.id = 'ptrIndicator';
  ptr.setAttribute('aria-hidden', 'true');
  ptr.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.18" stroke-width="2.6"/><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  document.body.appendChild(ptr);
  const shiftEls = Array.from(document.querySelectorAll('.league-bar, .subtab-bar, .search-row, #scrollArea'));
  const headerEl = document.querySelector('.site-header');
  const THRESHOLD = 64;
  const MAX_PULL = 104;
  let startX = 0;
  let startY = 0;
  let tracking = false;
  let pulling = false;
  let refreshing = false;
  let pullDist = 0;
  function modalOpen() {
    const bd = document.getElementById('modalBackdrop');
    return bd && bd.style.display !== 'none' && bd.style.display !== '';
  }
  function setIndicator(dist, animate) {
    ptr.style.transition = animate ? 'transform 0.28s ease, opacity 0.28s ease' : 'none';
    ptr.style.top = (headerEl ? headerEl.offsetHeight : 64) + 'px';
    ptr.style.transform = 'translate(-50%, ' + Math.round((dist - 44) / 2) + 'px)';
    shiftEls.forEach((el) => {
      el.style.transition = animate ? 'transform 0.28s ease' : 'none';
      el.style.transform = dist > 0 ? 'translateY(' + dist + 'px)' : '';
    });
    ptr.style.opacity = dist <= 4 ? '0' : String(Math.min(1, dist / 40));
    const svg = ptr.querySelector('svg');
    if (svg && !refreshing) svg.style.transform = 'rotate(' + Math.round(dist * 3.2) + 'deg)';
  }
  function reset(animate) {
    pulling = false;
    tracking = false;
    pullDist = 0;
    ptr.classList.remove('ptr-spinning');
    setIndicator(0, animate);
  }
  async function doRefresh() {
    refreshing = true;
    ptr.classList.add('ptr-spinning');
    setIndicator(THRESHOLD, true);
    const started = Date.now();
    try {
      JSON_CACHE.clear();
      Object.keys(TEAM_FORM_CACHE).forEach((k) => { delete TEAM_FORM_CACHE[k]; });
      Object.keys(TEAM_SCHEDULE_CACHE).forEach((k) => { delete TEAM_SCHEDULE_CACHE[k]; });
    } catch (e) {}
    try {
      if (searchActive) {
        const inp = document.getElementById('globalSearch');
        await doSearch(inp ? inp.value : '');
      } else {
        await loadTab(true);
      }
    } catch (e) {}
    const wait = Math.max(0, 650 - (Date.now() - started));
    setTimeout(() => { refreshing = false; reset(true); }, wait);
  }
  area.addEventListener('touchstart', (e) => {
    if (refreshing || e.touches.length !== 1) return;
    if (area.scrollTop > 0 || modalOpen()) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
    pulling = false;
    pullDist = 0;
  }, { passive: true });
  area.addEventListener('touchmove', (e) => {
    if (!tracking || refreshing || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    if (!pulling) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { tracking = false; return; }
      if (dy > 8 && area.scrollTop <= 0) pulling = true;
      else if (dy < -8) { tracking = false; return; }
      else return;
    }
    if (dy <= 0) { reset(true); return; }
    e.preventDefault();
    pullDist = Math.min(MAX_PULL, dy * 0.48);
    setIndicator(pullDist, false);
  }, { passive: false });
  function onEnd() {
    if (!tracking || refreshing) return;
    tracking = false;
    if (pulling && pullDist >= THRESHOLD) { pulling = false; doRefresh(); }
    else reset(true);
  }
  area.addEventListener('touchend', onEnd, { passive: true });
  area.addEventListener('touchcancel', () => { if (!refreshing) reset(true); }, { passive: true });
})();

/* ===== League detail page (FotMob-style, Zaw 2026-12-21) ===== */
const LEAGUE_SEASONS = {
  'eng.1': [['2024/25','Liverpool','Arsenal'],['2023/24','Manchester City','Arsenal'],['2022/23','Manchester City','Arsenal'],['2021/22','Manchester City','Liverpool'],['2020/21','Manchester City','Manchester United']],
  'esp.1': [['2024/25','Barcelona','Real Madrid'],['2023/24','Real Madrid','Barcelona'],['2022/23','Barcelona','Real Madrid'],['2021/22','Real Madrid','Barcelona'],['2020/21','Atlético Madrid','Real Madrid']],
  'ita.1': [['2024/25','Napoli','Inter'],['2023/24','Inter','AC Milan'],['2022/23','Napoli','Lazio'],['2021/22','AC Milan','Inter'],['2020/21','Inter','AC Milan']],
  'ger.1': [['2024/25','Bayern Munich','Bayer Leverkusen'],['2023/24','Bayer Leverkusen','VfB Stuttgart'],['2022/23','Bayern Munich','Borussia Dortmund'],['2021/22','Bayern Munich','Borussia Dortmund'],['2020/21','Bayern Munich','RB Leipzig']],
  'fra.1': [['2024/25','Paris Saint-Germain','Marseille'],['2023/24','Paris Saint-Germain','Monaco'],['2022/23','Paris Saint-Germain','Lens'],['2021/22','Paris Saint-Germain','Marseille'],['2020/21','Lille','Paris Saint-Germain']],
  'ned.1': [['2024/25','PSV Eindhoven','Ajax'],['2023/24','PSV Eindhoven','Feyenoord'],['2022/23','Feyenoord','PSV Eindhoven'],['2021/22','Ajax','PSV Eindhoven'],['2020/21','Ajax','PSV Eindhoven']],
  'por.1': [['2024/25','Sporting CP','Benfica'],['2023/24','Sporting CP','Benfica'],['2022/23','Benfica','FC Porto'],['2021/22','FC Porto','Sporting CP'],['2020/21','Sporting CP','FC Porto']],
  'uefa.champions': [['2024/25','Paris Saint-Germain','Inter'],['2023/24','Real Madrid','Borussia Dortmund'],['2022/23','Manchester City','Inter'],['2021/22','Real Madrid','Liverpool'],['2020/21','Chelsea','Manchester City']],
  'uefa.europa': [['2024/25','Tottenham Hotspur','Manchester United'],['2023/24','Atalanta','Bayer Leverkusen'],['2022/23','Sevilla','AS Roma'],['2021/22','Eintracht Frankfurt','Rangers'],['2020/21','Villarreal','Manchester United']],
};
const SOFA_TOURNAMENT = { 'eng.1': 17, 'esp.1': 8, 'ita.1': 23, 'ger.1': 35, 'fra.1': 34, 'ned.1': 37, 'por.1': 238, 'uefa.champions': 7, 'uefa.europa': 679, 'eng.2': 18, 'sco.1': 36, 'tur.1': 52, 'bel.1': 38, 'nor.1': 20, 'swe.1': 40, 'usa.1': 242, 'bra.1': 325, 'uefa.europa.conf': 17015 };
let _lgPage = { id: null, tab: 'table', tableMode: 'short', entries: null, expand: {} };
function lgStat(en, n) { const s = (en.stats || []).find((x) => x.name === n); return s ? s.displayValue : '–'; }
function lgNum(en, n) { const v = parseFloat(lgStat(en, n)); return isNaN(v) ? 0 : v; }
async function lgEntries(lg) {
  const d = await getJSON(`https://site.web.api.espn.com/apis/v2/sports/soccer/${lg}/standings`);
  return ((d && d.children) || []).flatMap((c) => (c.standings && c.standings.entries) || []);
}
function openLeaguePage(lg) {
  const meta = LEAGUES.find((l) => l.id === lg);
  if (!meta) return;
  navPush();
  _lgPage = { id: lg, tab: 'table', tableMode: 'short', entries: null, expand: {} };
  const box = $('#modalBox');
  $('#modalBackdrop').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  box.scrollTop = 0;
  lgRenderShell(meta);
  lgRenderTab();
}
window.openLeaguePage = openLeaguePage;
function lgRenderShell(meta) {
  const box = $('#modalBox');
  const tabs = [
    ['table', tr('အဆင့်', 'Table')], ['fixtures', tr('ပွဲစဉ်', 'Fixtures')],
    ['news', tr('သတင်း', 'News')], ['players', tr('ကစားသမား', 'Player stats')],
    ['teams', tr('အသင်း', 'Team stats')], ['transfers', tr('အပြောင်းအရွှေ့', 'Transfers')],
    ['totw', 'TOTW'], ['seasons', tr('ရာသီများ', 'Seasons')],
  ];
  box.innerHTML = `
    <div class="lg-head">
      <button class="fm-back lg-back" onclick="closeModal()" aria-label="Back">←</button>
      <div class="lg-head-icon">${meta.logo ? `<img class="lg-head-logo" src="${esc(crestUrl(meta.logo, 128))}" decoding="async" alt="" onerror="this.remove()">` : ''}<span class="lg-head-flag">${meta.icon}</span></div>
      <div class="lg-head-txt">
        <div class="lg-head-name">${esc(leagueLabel(meta))}</div>
        <div class="lg-head-sub">${esc(LANG === 'en' ? meta.country : meta.countryMm)} • 2026/27</div>
      </div>
    </div>
    <div class="lg-tabs">${tabs.map(([k, label]) =>
      `<button class="lg-tab${_lgPage.tab === k ? ' active' : ''}" onclick="lgSetTab('${k}')">${esc(label)}</button>`).join('')}</div>
    <div id="lgBody" class="lg-body"><div class="loading">${tr('ဆွဲနေသည်…', 'Loading…')}</div></div>`;
}
function lgSetTab(k) {
  _lgPage.tab = k;
  document.querySelectorAll('.lg-tab').forEach((b) => b.classList.toggle('active', b.getAttribute('onclick') === `lgSetTab('${k}')`));
  const body = document.getElementById('lgBody');
  if (body) body.innerHTML = `<div class="loading">${tr('ဆွဲနေသည်…', 'Loading…')}</div>`;
  lgRenderTab();
}
window.lgSetTab = lgSetTab;
async function lgRenderTab() {
  const lg = _lgPage.id, tab = _lgPage.tab;
  const body = document.getElementById('lgBody');
  if (!body) return;
  try {
    let html = '';
    if (tab === 'table') html = await lgTableHtml(lg);
    else if (tab === 'fixtures') html = await lgFixturesHtml(lg);
    else if (tab === 'news') html = await lgNewsHtml(lg, 'news.json', 'news');
    else if (tab === 'transfers') html = await lgNewsHtml(lg, 'transfers.json', 'transfers');
    else if (tab === 'players') html = await lgPlayerStatsHtml(lg);
    else if (tab === 'teams') html = await lgTeamStatsHtml(lg);
    else if (tab === 'totw') html = await lgTotwHtml(lg);
    else if (tab === 'seasons') html = await lgSeasonsHtml(lg);
    if (_lgPage.id === lg && _lgPage.tab === tab && document.getElementById('lgBody')) {
      document.getElementById('lgBody').innerHTML = html;
      if (typeof loadAllSocial === 'function') loadAllSocial();
      if (tab === 'fixtures') { const t = document.getElementById('lgToday'); if (t) t.scrollIntoView({ block: 'start' }); }
    }
  } catch (e) {
    if (document.getElementById('lgBody')) document.getElementById('lgBody').innerHTML =
      `<div class="empty">${tr('ဆွဲမရသေးပါ။ နောက်မှ ပြန်စမ်းပါ။', 'Could not load. Try again later.')}</div>`;
  }
}
function lgSetTableMode(m) { _lgPage.tableMode = m; lgRenderTab(); }
window.lgSetTableMode = lgSetTableMode;
async function lgTableHtml(lg) {
  if (!_lgPage.entries) _lgPage.entries = await lgEntries(lg);
  const entries = _lgPage.entries;
  if (!entries.length) return `<div class="empty">${tr('အဆင့်ဇယား မရသေးပါ။', 'Standings not available yet.')}</div>`;
  const mode = _lgPage.tableMode;
  const modes = [['short', tr('အတို', 'Short')], ['full', tr('အပြည့်', 'Full')], ['form', 'Form'], ['home', tr('အိမ်', 'Home')], ['away', tr('အဝေး', 'Away')]];
  const modeBar = `<div class="lg-modes">${modes.map(([k, l]) =>
    `<button class="lg-mode${mode === k ? ' active' : ''}" onclick="lgSetTableMode('${k}')">${esc(l)}</button>`).join('')}</div>`;
  let rows = entries, splits = {}, forms = {};
  if (mode === 'form') {
    const got = await mapLimit(entries, 6, (en) => fetchTeamForm(lg, (en.team || {}).id));
    entries.forEach((en, i) => { forms[(en.team || {}).id] = got[i]; });
  }
  if (mode === 'home' || mode === 'away') {
    const got = await mapLimit(entries, 6, (en) => fetchTeamSchedule(lg, (en.team || {}).id));
    entries.forEach((en, i) => { const tid = (en.team || {}).id; splits[tid] = teamSplit(got[i], tid, mode); });
    rows = entries.slice().sort((a, b) => {
      const sa = splits[(a.team || {}).id] || {}, sb = splits[(b.team || {}).id] || {};
      return (sb.pts - sa.pts) || (sb.gd - sa.gd) || (sb.gf - sa.gf);
    });
  }
  const head = mode === 'short'
    ? `<th>#</th><th class="lg-th-team">${tr('အသင်း', 'Team')}</th><th>${tr('ပွဲ', 'P')}</th><th>+/-</th><th>${tr('မှတ်', 'Pts')}</th>`
    : mode === 'form'
      ? `<th>#</th><th class="lg-th-team">${tr('အသင်း', 'Team')}</th><th>${tr('ပွဲ', 'P')}</th><th>${tr('မှတ်', 'Pts')}</th><th>Form</th>`
      : `<th>#</th><th class="lg-th-team">${tr('အသင်း', 'Team')}</th><th>${tr('ပွဲ', 'P')}</th><th>${tr('နိုင်', 'W')}</th><th>${tr('သရေ', 'D')}</th><th>${tr('ရှုံး', 'L')}</th><th>GF</th><th>GA</th><th>+/-</th><th>${tr('မှတ်', 'Pts')}</th>`;
  const body = rows.map((en, i) => {
    const tm = en.team || {};
    const logo = tm.logos && tm.logos[0] ? `<img src="${esc(crestUrl(tm.logos[0].href, 64))}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : '';
    const name = esc(teamLabel(tm.id && TEAMS_MM[tm.id], tm.shortDisplayName || tm.displayName || ''));
    const zn = (mode === 'home' || mode === 'away') ? null : zoneOfEntry(en);
    const sp = splits[tm.id];
    const cells = mode === 'short'
      ? `<td>${esc(lgStat(en, 'gamesPlayed'))}</td><td>${esc(lgStat(en, 'pointDifferential'))}</td><td class="lg-pts">${esc(lgStat(en, 'points'))}</td>`
      : mode === 'form'
        ? `<td>${esc(lgStat(en, 'gamesPlayed'))}</td><td class="lg-pts">${esc(lgStat(en, 'points'))}</td><td>${formDotsHtml(forms[tm.id] || [])}</td>`
        : sp
          ? `<td>${sp.p}</td><td>${sp.w}</td><td>${sp.d}</td><td>${sp.l}</td><td>${sp.gf}</td><td>${sp.ga}</td><td>${sp.gd > 0 ? '+' : ''}${sp.gd}</td><td class="lg-pts">${sp.pts}</td>`
          : `<td>${esc(lgStat(en, 'gamesPlayed'))}</td><td>${esc(lgStat(en, 'wins'))}</td><td>${esc(lgStat(en, 'ties'))}</td><td>${esc(lgStat(en, 'losses'))}</td><td>${esc(lgStat(en, 'pointsFor'))}</td><td>${esc(lgStat(en, 'pointsAgainst'))}</td><td>${esc(lgStat(en, 'pointDifferential'))}</td><td class="lg-pts">${esc(lgStat(en, 'points'))}</td>`;
    return `<tr${zn ? ` class="zone-row" style="--zone:${zn.color}"` : ''}>
      <td class="lg-rank">${mode === 'home' || mode === 'away' ? i + 1 : esc(lgStat(en, 'rank'))}</td>
      <td class="team-cell"><button class="lg-team-btn" onclick="openTeamDetail('${esc(tm.id)}')">${logo}<span>${name}</span></button></td>${cells}</tr>`;
  }).join('');
  return `${modeBar}<div class="table-wrap lg-table-wrap"><table class="standings lg-table"><tr>${head}</tr>${body}</table></div>` +
    ((mode === 'home' || mode === 'away') ? '' : zoneLegendHtml(entries.map(zoneOfEntry)));
}
async function lgFixturesHtml(lg) {
  // ESPN scoreboard rejects date RANGES (400); YYYYMM month queries work.
  const months = [-1, 0, 1].map((off) => {
    const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + off);
    return d.toISOString().slice(0, 7).replace('-', '');
  });
  const boards = await Promise.all(months.map((m) =>
    getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/scoreboard?dates=${m}&limit=300`).catch(() => null)));
  const seen = new Set(); const all = [];
  boards.forEach((b) => ((b && b.events) || []).forEach((e) => { if (!seen.has(e.id)) { seen.add(e.id); all.push(e); } }));
  const from = Date.now() - 14 * 86400000, to = Date.now() + 21 * 86400000;
  const events = all.filter((e) => { const t = new Date(e.date).getTime(); return t >= from && t <= to; });
  if (!events.length) return `<div class="empty">${tr('ပွဲစဉ် မရှိသေးပါ။', 'No fixtures in this window.')}</div>`;
  events.forEach((e) => { EVENT_LEAGUE[e.id] = lg; });
  const byDay = {};
  events.slice().sort((a, b) => new Date(a.date) - new Date(b.date)).forEach((e) => {
    const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(e.date));
    (byDay[day] = byDay[day] || []).push(e);
  });
  return Object.keys(byDay).map((day) => {
    const rows = byDay[day].map((e) => {
      const c = (e.competitions && e.competitions[0]) || {};
      const cs = c.competitors || [];
      const home = cs.find((x) => x.homeAway === 'home') || cs[0] || {};
      const away = cs.find((x) => x.homeAway === 'away') || cs[1] || {};
      const st = (c.status && c.status.type) || {};
      const mid = st.state === 'pre'
        ? esc(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(e.date)))
        : `${esc(home.score != null ? home.score : '–')} - ${esc(away.score != null ? away.score : '–')}`;
      const badge = st.state === 'in' ? `<span class="lg-live">${esc((c.status && c.status.displayClock) || 'LIVE')}</span>`
        : st.state === 'post' ? '<span class="lg-ft">FT</span>' : '';
      const nm = (x) => esc(teamLabel(x.team && TEAMS_MM[x.team.id], (x.team && (x.team.shortDisplayName || x.team.displayName)) || ''));
      const logo = (x) => x.team && x.team.logo ? `<img src="${esc(crestUrl(x.team.logo, 64))}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : '';
      return `<button class="lg-fix-row" onclick="openMatchDetail('${esc(e.id)}')">
        <span class="lg-fix-team lg-fix-home">${nm(home)}${logo(home)}</span>
        <span class="lg-fix-mid">${mid}${badge}</span>
        <span class="lg-fix-team">${logo(away)}${nm(away)}</span></button>`;
    }).join('');
    const isToday = byDay[day].some((e) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Yangon' }).format(new Date(e.date)) === new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Yangon' }).format(new Date()));
    return `<div class="lg-day"${isToday ? ' id="lgToday"' : ''}>${esc(day)}</div><div class="lg-card">${rows}</div>`;
  }).join('');
}
function relTime(iso) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
  return mins < 60 ? mins + tr(' မိနစ်အကြာ', 'm ago') : mins < 1440 ? Math.round(mins / 60) + tr(' နာရီအကြာ', 'h ago') : Math.round(mins / 1440) + tr(' ရက်အကြာ', 'd ago');
}
async function lgNewsHtml(lg, file, key) {
  const data = await getJSON(file).catch(() => null);
  const items = ((data && data[key]) || []).filter((n) => {
    const ls = leaguesOfText([n.title, n.body, n.title_mm, n.body_mm, n.title_en, n.body_en, n.source].filter(Boolean).join(' '));
    return ls.has(lg);
  });
  if (!items.length) return `<div class="empty">${tr('ဒီလိဂ်အတွက် သတင်း မရှိသေးပါ။', 'No stories for this league yet.')}</div>`;
  return items.map((n) => {
    const nTitle = contentField(n, 'title_mm', ['title_en', 'title']);
    const body = esc(contentField(n, 'body_mm', ['body_en', 'body'])).replace(/\n/g, '<br>');
    const when = n.published ? esc(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(n.published))) : '';
    return `<article class="news-card">
      ${n.image ? `<img class="news-img" width="800" height="450" src="${esc(n.image)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
      <div class="news-body"><h3 class="news-title">${esc(nTitle)}</h3>
      <div class="news-text">${body}</div>
      <div class="news-meta">📰 ${esc(n.source || '')}${when ? ' • ' + when : ''}${n.published ? ' • ' + relTime(n.published) : ''}</div>
      ${typeof socialButtons === 'function' ? socialButtons(n.id || '', nTitle) : ''}</div></article>`;
  }).join('');
}
function lgExpand(key) { _lgPage.expand[key] = !_lgPage.expand[key]; lgRenderTab(); }
window.lgExpand = lgExpand;
function initials(nm) { return String(nm || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase(); }
function teamCrestByMm(team) {
  if (!TEAM_BY_MM || !Object.keys(TEAM_BY_MM).length) {
    TEAM_BY_MM = {};
    Object.entries(TEAMS_MM || {}).forEach(([id, r]) => { if (r && r.mm) TEAM_BY_MM[r.mm] = { id, abbr: r.abbr || '' }; });
  }
  const rec = TEAM_BY_MM[team];
  return rec ? crestUrl(`https://a.espncdn.com/i/teamlogos/soccer/500/${rec.id}.png`, 64) : '';
}
function lgLeaderCard(key, title, rows, valLabel) {
  if (!rows.length) return '';
  const open = _lgPage.expand[key];
  const shown = open ? rows.slice(0, 15) : rows.slice(0, 3);
  const body = shown.map((r, i) => `
    <div class="lg-leader-row">
      <span class="lg-leader-rank${i === 0 ? ' lg-leader-top' : ''}">${i + 1}</span>
      ${r.img ? `<img class="lg-leader-img" src="${esc(r.img)}" alt="" loading="lazy" decoding="async" onerror="this.outerHTML='<span class=lg-leader-ava>${esc(initials(r.player))}</span>'">` : `<span class="lg-leader-ava">${esc(initials(r.player))}</span>`}
      <span class="lg-leader-name">${r.pid ? `<button class="player-link" onclick="openPlayerDetail('${esc(r.pid)}')">${esc(r.player)}</button>` : esc(r.player)}<small>${esc(r.team || '')}</small></span>
      <b class="lg-leader-val">${esc(r.val)}</b>
    </div>`).join('');
  return `<div class="lg-card lg-leader-card">
    <div class="lg-card-title">${esc(title)}<span>${esc(valLabel)}</span></div>${body}
    ${rows.length > 3 ? `<button class="lg-expand" onclick="lgExpand('${key}')">${open ? tr('ခေါက်မယ် ▴', 'Show less ▴') : tr('အကုန်ကြည့်မယ် ▾', 'Show all ▾')}</button>` : ''}
  </div>`;
}

/* ESPN statistics leaders (fallback for leagues not in scorers.json; may lag) */
async function espnLeaders(lg) {
  try {
    const d = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/statistics`);
    const pick = (name, key) => {
      const cat = ((d && d.stats) || []).find((x) => x.name === name);
      return ((cat && cat.leaders) || []).map((l, i) => {
        const a = l.athlete || {};
        const tm = a.team || {};
        return { rank: i + 1, player: a.displayName || a.shortName || '', pid: a.id || null,
          team: tm.displayName || tm.name || '', [key]: Math.round(Number(l.value) || 0),
          img: crestUrl((tm.logos && tm.logos[0] && tm.logos[0].href) || (tm.id ? `https://a.espncdn.com/i/teamlogos/soccer/500/${tm.id}.png` : ''), 64) };
      }).filter((x) => x.player);
    };
    return { scorers: pick('goalsLeaders', 'goals'), assists: pick('assistsLeaders', 'assists') };
  } catch (e) { return { scorers: [], assists: [] }; }
}
async function lgPlayerStatsHtml(lg) {
  const data = await getJSON('scorers.json').catch(() => null);
  if (!data) return `<div class="empty">${tr('စာရင်း ဆွဲမရသေးပါ။', 'Could not load.')}</div>`;
  let scorers = ((data.leagues || {})[lg] || []).map((x) => ({ ...x, val: x.goals, img: teamCrestByMm(x.team) }));
  let assists = ((data.assists || {})[lg] || []).map((x) => ({ ...x, val: x.assists, img: teamCrestByMm(x.team) }));
  let srcNote = '';
  if (!scorers.length && !assists.length) {
    const espn = await espnLeaders(lg);
    scorers = espn.scorers.map((x) => ({ ...x, val: x.goals }));
    assists = espn.assists.map((x) => ({ ...x, val: x.assists }));
    if (scorers.length || assists.length) srcNote = `<div class="lg-note">${tr('အရင်းအမြစ်: ESPN', 'Source: ESPN')}</div>`;
  }
  const byPid = {};
  scorers.forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { player: x.player, team: x.team, pid: x.pid, g: 0, a: 0 }; byPid[k].g += Number(x.goals) || 0; });
  assists.forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { player: x.player, team: x.team, pid: x.pid, g: 0, a: 0 }; byPid[k].a += Number(x.assists) || 0; });
  const ga = Object.values(byPid).map((x) => ({ ...x, val: x.g + x.a, img: teamCrestByMm(x.team) })).sort((a, b) => b.val - a.val || b.g - a.g);
  const html = lgLeaderCard('scorers', tr('ဂိုးသွင်းအများဆုံး', 'Top scorer'), scorers, tr('ဂိုး', 'Goals')) +
    lgLeaderCard('assists', tr('Assist အများဆုံး', 'Most assists'), assists, 'Assist') +
    lgLeaderCard('ga', tr('ဂိုး + Assist', 'Goals + Assists'), ga, 'G+A');
  return html ? html + srcNote : `<div class="empty">${tr('စာရင်း မရသေးပါ။', 'Not available yet.')}</div>`;
}
async function lgTeamStatsHtml(lg) {
  if (!_lgPage.entries) _lgPage.entries = await lgEntries(lg);
  const entries = _lgPage.entries.filter((en) => lgNum(en, 'gamesPlayed') > 0);
  if (!entries.length) return `<div class="empty">${tr('စာရင်း မရသေးပါ။', 'Not available yet.')}</div>`;
  const got = await mapLimit(entries, 6, (en) => fetchTeamSchedule(lg, (en.team || {}).id));
  const splits = {};
  entries.forEach((en, i) => { const tid = (en.team || {}).id; splits[tid] = teamSplit(got[i], tid, null); });
  const mk = (fn, dec) => entries.map((en) => {
    const tm = en.team || {};
    return { player: teamLabel(tm.id && TEAMS_MM[tm.id], tm.shortDisplayName || tm.displayName || ''), team: '', pid: null, img: crestUrl((tm.logos && tm.logos[0] && tm.logos[0].href) || (tm.id ? `https://a.espncdn.com/i/teamlogos/soccer/500/${tm.id}.png` : ''), 64), val: fn(en, splits[tm.id] || {}).toFixed(dec) };
  }).sort((a, b) => parseFloat(b.val) - parseFloat(a.val));
  const p = (en) => Math.max(1, lgNum(en, 'gamesPlayed'));
  return lgLeaderCard('tgf', tr('ပွဲတိုင်း သွင်းဂိုး', 'Goals per match'), mk((en) => lgNum(en, 'pointsFor') / p(en), 2), tr('ဂိုး/ပွဲ', 'Goals')) +
    lgLeaderCard('tga', tr('ပွဲတိုင်း ပေးဂိုး (နည်းလေ ကောင်းလေ)', 'Conceded per match (lower is better)'),
      mk((en) => lgNum(en, 'pointsAgainst') / p(en), 2).sort((a, b) => parseFloat(a.val) - parseFloat(b.val)), tr('ဂိုး/ပွဲ', 'Goals')) +
    lgLeaderCard('tcs', tr('ဂိုးမပေးရပွဲ', 'Clean sheets'), mk((en, sp) => sp.cs || 0, 0), 'CS') +
    lgLeaderCard('tfts', tr('ဂိုးမသွင်းနိုင်ပွဲ', 'Failed to score'), mk((en, sp) => sp.fts || 0, 0), 'FTS') +
    lgLeaderCard('tgd', tr('ဂိုးကွာခြားချက်', 'Goal difference'), mk((en) => lgNum(en, 'pointDifferential'), 0), '+/-');
}
function totwPitchHtml(norm, title, sub) {
  const line = (list) => `<div class="totw-line">${list.map((p) => `
      <div class="totw-player">
        <div class="totw-photo-wrap">
          ${p.id ? `<img class="totw-photo" src="photos/${esc(p.id)}.jpg" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
          ${p.teamId ? `<img class="totw-crest" src="https://img.sofascore.com/api/v1/team/${esc(p.teamId)}/image" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : (p.img ? `<img class="totw-crest" src="${esc(p.img)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : '')}
          ${p.rating != null ? `<span class="totw-rating">${Number(p.rating).toFixed(1)}</span>` : ''}
        </div>
        <div class="totw-name">${esc(p.name)}</div>
        <div class="totw-team">${esc(p.team || '')}</div>
      </div>`).join('')}</div>`;
  const byPos = (codes) => norm.filter((p) => codes.includes(p.pos));
  const fwd = byPos(['F']), mid = byPos(['M']), def = byPos(['D']), gk = byPos(['G']);
  let pitch;
  if (gk.length && def.length && mid.length && fwd.length) {
    pitch = `<div class="totw-pitch">${line(fwd)}${line(mid)}${line(def)}${line(gk)}</div>`;
  } else {
    pitch = `<div class="lg-card">${norm.map((p) => `<div class="lg-leader-row"><span class="lg-leader-rank">${esc(p.pos || '–')}</span><span class="lg-leader-name">${esc(p.name)}<small>${esc(p.team || '')}</small></span><b class="lg-leader-val">${p.rating != null ? Number(p.rating).toFixed(1) : ''}</b></div>`).join('')}</div>`;
  }
  return `<div class="lg-card-title" style="border:none">${esc(title)}<span>${esc(sub || '')}</span></div>${pitch}`;
}
async function lgTotwHtml(lg) {
  const tid = SOFA_TOURNAMENT[lg];
  const sofa = async (path) => {
    const r = await fetch(`https://www.sofascore.com/api/v1/${path}`);
    if (!r.ok) throw new Error('sofa ' + r.status);
    return r.json();
  };
  const normPlayers = (players) => players.map((x) => {
    const pl = x.player || x;
    return {
      id: pl.id, name: pl.shortName || pl.name || '', pos: (pl.position || x.position || '').toUpperCase(),
      team: (x.team && x.team.name) || '', teamId: x.team && x.team.id,
      rating: x.rating != null ? Number(x.rating) : (x.statistics && x.statistics.rating != null ? Number(x.statistics.rating) : null),
    };
  }).filter((p) => p.name);
  if (tid) {
    try {
      const seasons = await sofa(`unique-tournament/${tid}/seasons`);
      const sid = seasons && seasons.seasons && seasons.seasons[0] && seasons.seasons[0].id;
      if (sid) {
        // Official TOTW: periods list (newest first), each period id -> team-of-the-week/{id}
        let periodIds = [];
        try {
          const pd = await sofa(`unique-tournament/${tid}/season/${sid}/team-of-the-week/periods`);
          const periods = (pd && (pd.periods || pd.teamOfTheWeekPeriods || pd.rounds)) || (Array.isArray(pd) ? pd : []);
          periodIds = periods.map((x) => (x && x.id != null ? x.id : x)).filter((x) => x != null);
        } catch (e) { periodIds = []; }
        if (!periodIds.length) {
          try {
            const rd = await sofa(`unique-tournament/${tid}/season/${sid}/team-of-the-week/rounds`);
            const rounds = (rd && (rd.rounds || rd.teamOfTheWeekRounds)) || (Array.isArray(rd) ? rd : []);
            periodIds = rounds.map((x) => (x && x.round != null ? x.round : x)).filter((x) => x != null).reverse();
          } catch (e) { periodIds = []; }
        }
        for (const pid of periodIds.slice(0, 3)) {
          try {
            const d = await sofa(`unique-tournament/${tid}/season/${sid}/team-of-the-week/${pid}`);
            const players = (d && (d.players || (d.teamOfTheWeek && d.teamOfTheWeek.players))) || [];
            const norm = normPlayers(players);
            if (norm.length >= 11) {
              const formation = (d && (d.formation || (d.teamOfTheWeek && d.teamOfTheWeek.formation))) || '';
              return totwPitchHtml(norm, `${tr('အပတ် အကောင်းဆုံးအသင်း', 'Team of the Week')}${formation ? ' • ' + formation : ''}`, 'Sofascore') +
                `<div class="lg-note">${tr('Sofascore rating အပေါ် အခြေခံသည်', 'Based on Sofascore ratings')}</div>`;
            }
          } catch (e) { /* try previous period */ }
        }
        // Fallback: Best XI computed from latest finished round match ratings
        try {
          const rd = await sofa(`unique-tournament/${tid}/season/${sid}/rounds`);
          const cur = rd && rd.currentRound && rd.currentRound.round;
          const roundNums = ((rd && rd.rounds) || []).map((x) => x.round).filter((x) => x != null);
          const tryRounds = [...new Set([cur, cur - 1, ...roundNums.slice(-3).reverse()])].filter((x) => x != null && x > 0);
          for (const rn of tryRounds.slice(0, 3)) {
            const ed = await sofa(`unique-tournament/${tid}/season/${sid}/events/round/${rn}`).catch(() => null);
            const events = ((ed && ed.events) || []).filter((e) => e.status && e.status.type === 'finished');
            if (events.length < 3) continue;
            const lineups = await mapLimit(events.slice(0, 12), 4, (e) => sofa(`event/${e.id}/lineups`).catch(() => null));
            const pool = [];
            lineups.forEach((lu, i) => {
              if (!lu) return;
              [['home', events[i].homeTeam], ['away', events[i].awayTeam]].forEach(([side, team]) => {
                ((lu[side] && lu[side].players) || []).forEach((x) => {
                  const pl = x.player || {};
                  const rating = x.statistics && x.statistics.rating != null ? Number(x.statistics.rating) : null;
                  if (rating != null && pl.name) pool.push({ id: pl.id, name: pl.shortName || pl.name, pos: (pl.position || '').toUpperCase(), team: (team && team.name) || '', teamId: team && team.id, rating });
                });
              });
            });
            const pick = (pos, n) => pool.filter((p) => p.pos === pos).sort((a, b) => b.rating - a.rating).slice(0, n);
            const xi = [...pick('G', 1), ...pick('D', 4), ...pick('M', 3), ...pick('F', 3)];
            if (xi.length >= 11) {
              return totwPitchHtml(xi, `${tr('အပတ် အကောင်းဆုံးအသင်း', 'Team of the Week')} — ${tr('အပတ်', 'Round')} ${rn}`, 'Sofascore') +
                `<div class="lg-note">${tr('နောက်ဆုံးပွဲစဉ် Sofascore rating များမှ တွက်ထားသည်', 'Computed from latest round Sofascore ratings')}</div>`;
            }
          }
        } catch (e) { /* fall through to scorers */ }
      }
    } catch (e) { /* fall through to scorers */ }
  }
  // Final fallback: season top performers from scorers data, honestly labelled
  try {
    const data = await getJSON('scorers.json');
    const byPid = {};
    ((data.leagues || {})[lg] || []).forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { name: x.player, team: x.team, pid: x.pid, g: 0, a: 0 }; byPid[k].g += Number(x.goals) || 0; });
    ((data.assists || {})[lg] || []).forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { name: x.player, team: x.team, pid: x.pid, g: 0, a: 0 }; byPid[k].a += Number(x.assists) || 0; });
    if (!Object.keys(byPid).length) {
      const espn = await espnLeaders(lg);
      espn.scorers.forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { name: x.player, team: x.team, pid: x.pid, g: 0, a: 0 }; byPid[k].g += Number(x.goals) || 0; });
      espn.assists.forEach((x) => { const k = x.pid || x.player; byPid[k] = byPid[k] || { name: x.player, team: x.team, pid: x.pid, g: 0, a: 0 }; byPid[k].a += Number(x.assists) || 0; });
    }
    const top = Object.values(byPid).sort((a, b) => (b.g + b.a) - (a.g + a.a) || b.g - a.g).slice(0, 11);
    if (top.length) {
      const rows = top.map((p, i) => `<div class="lg-leader-row"><span class="lg-leader-rank${i === 0 ? ' lg-leader-top' : ''}">${i + 1}</span>${teamCrestByMm(p.team) ? `<img class="lg-leader-img" src="${esc(teamCrestByMm(p.team))}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''}<span class="lg-leader-name">${esc(p.name)}<small>${esc(p.team || '')} • ⚽ ${p.g} • 🅰️ ${p.a}</small></span><b class="lg-leader-val">${p.g + p.a}</b></div>`).join('');
      return `<div class="lg-card"><div class="lg-card-title">${tr('ဒီရာသီ ထိပ်ဆုံး ကစားသမားများ', 'Top performers this season')}<span>G+A</span></div>${rows}</div>` +
        `<div class="lg-note">${tr('TOTW data မရသေးလို့ ဂိုး+Assist ထိပ်ဆုံးများကို ပြထားသည်', 'Team of the Week unavailable — showing top goal contributors instead')}</div>`;
    }
  } catch (e) { /* empty below */ }
  return `<div class="empty">${tr('ဒီအပတ် TOTW data မရသေးပါ။', 'Team of the Week data is not available right now.')}</div>`;
}

let _seasonsData = null;
async function lgSeasonsHtml(lg) {
  let rows = null, note = '';
  try {
    if (!_seasonsData) _seasonsData = await getJSON('seasons.json');
    rows = _seasonsData && _seasonsData.leagues && _seasonsData.leagues[lg];
    const n = _seasonsData && _seasonsData.notes && _seasonsData.notes[lg];
    if (n) note = LANG === 'en' ? n[0] : n[1];
  } catch (e) { rows = null; }
  if (!rows || !rows.length) rows = LEAGUE_SEASONS[lg] || [];
  if (!rows.length) return `<div class="empty">${tr('ရာသီစာရင်း မရသေးပါ။', 'Seasons not available.')}</div>`;
  const byEn = {};
  Object.entries(TEAMS_MM || {}).forEach(([id, r]) => { if (r && r.en) byEn[r.en.toLowerCase()] = id; });
  const crest = (name) => {
    const id = byEn[String(name || '').toLowerCase()];
    return id ? `<img class="lg-season-crest" src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${esc(id)}.png&w=64&h=64" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : '';
  };
  return `<div class="lg-card"><div class="lg-card-title">${tr('ချန်ပီယံများ', 'Champions')}<span>${rows.length} ${tr('ရာသီ', 'seasons')}</span></div>` +
    (note ? `<div class="lg-note" style="padding:0 2px 6px">${esc(note)}</div>` : '') +
    rows.map(([season, winner, runner]) => `
      <div class="lg-leader-row lg-season-row"><span class="lg-season">${esc(season)}${lg === 'eng.1' && parseInt(season, 10) < 1992 ? `<small style="display:block;font-size:9px;color:var(--fm-muted);font-weight:600">First Division</small>` : ''}</span>
      ${crest(winner)}
      <span class="lg-leader-name">🏆 ${esc(winner)}<small>${tr('ဒုတိယ', 'Runner-up')}: ${esc(runner)}</small></span></div>`).join('') +
    `</div>`;
}
