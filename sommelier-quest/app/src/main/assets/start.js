'use strict';
/* ---------- start the app ---------- */
save();home();if(!S.user&&!S.skip&&!Object.keys(S.les).length)go('login',[],'Welcome');if(S.user?.uid){if(FB().ready&&!FB().uid){S.user=null;save()}else{syncSoon();setTimeout(()=>{if(S.user?.uid)loadFinds().then(()=>{if(stack[stack.length-1][0]==='home'&&newFinds())paint(1)}).catch(()=>{})},4000)}}if(window.App&&App.ready)App.ready();
