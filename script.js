const bestrt= localStorage.getItem('bestrt') || 0
const csths= localStorage.getItem('csths') || 0
const simonmsayshigh = localStorage.getItem('simonsayshigh') || 0
const aimscore = localStorage.getItem('aimscore') || 0

document.getElementById('rt').innerHTML='Reaction time test: ' + bestrt.toString().slice(0,6) + 'ms'
document.getElementById('cs').innerHTML='Click speed test: ' + (csths/10).toString().slice(0,6)+'cps'
document.getElementById('simonsays').innerHTML='Simon Says: ' + simonmsayshigh.toString()+' rounds'
document.getElementById('aimtrack').innerHTML='Aim Trainer: ' + aimscore;
