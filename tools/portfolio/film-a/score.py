"""A little piece of yesterday. Original 16s score and foley, rendered at 48 kHz."""
from pathlib import Path
import os
import wave
import numpy as np

R = 48000
rng = np.random.default_rng(19360408)
TAU = 2*np.pi
model = os.getenv('P2M_CUT') == 'model'
out = Path('.local/model' if model else '.local/film-a')
out.mkdir(exist_ok=True,parents=True)
music = np.zeros((16*R,2))
fx,room = np.zeros_like(music),np.zeros_like(music)
def time(d):
    return np.arange(round(R*d))/R

def noise(t,lo,hi):
    f=np.fft.rfftfreq(len(t),1/R)
    fil=1/np.sqrt((1+(lo/np.maximum(1,f))**8)*(1+(f/hi)**8))
    n=np.fft.irfft(np.fft.rfft(rng.standard_normal(len(t)))*fil,n=len(t))
    return n/(np.std(n)+1e-9)

def add(at,x,gain,pan=0.,wet=.17,bus=fx):
    i=round(at*R)
    n=min(len(bus)-i,len(x))
    ramp=np.minimum(1,np.arange(len(x),0,-1)/min(500,len(x)/6))
    p=np.broadcast_to(pan,x.shape)
    y=(gain*ramp*x)[:,None]*np.stack((np.sqrt(1-p),np.sqrt(1+p)),axis=1)
    bus[i:i+n]+=y[:n]
    room[i:i+n]+=y[:n]*wet

def env(t,d,attack=.01,release=.045):
    return np.minimum(1,t/attack)*np.clip((d-t)/release,0,1)

def freq(note):
    return 440*2**((note-69)/12)

def piano(at,n,g,d=1.3,pan=0.):
    # Mallet attack, felt damping and slightly detuned string pairs.
    f=freq(n); t=time(d+.45); z=t*TAU*f
    e=(1-np.exp(-t/.004))*np.exp(-t/(.63*d)) * np.exp(-np.maximum(0,t-d)/.108)
    x=np.zeros_like(t)
    for h,a in [(1,.72),(2,.34),(3,.16),(4,.097),(5,.044),(7,.029),(9,.009)]:
        phase=z*h*(1+.000047*h*h)+.14*max(h-2,0)
        a0=np.exp(-t*(h-1)*1.7)
        x+=a*(np.sin(phase)*.63+.37*np.sin(phase*1.0016))*a0
    x+=.092*np.sin(6.97*z)*np.exp(-t/.048)+.075*noise(t,310,2600)*np.exp(-t/.019)
    add(at,x*e,g,pan,.32,music)

def chord(at,notes,g,d=1.46):
    for i,n in enumerate(notes):
        piano(at+i*.018+rng.random()*.008,n,g*(.86+ .15*rng.random()),d,.42*(2*i/len(notes)-1))

def bass(at,n,g,d):
    t=time(d); f=freq(n); z=TAU*f*(t+.00125*(1-np.exp(-t/.022)))
    x=(np.sin(z)+.5*np.sin(2*z+.21)*np.exp(-t*4.2)+.32*np.sin(3*z+.8)*np.exp(-t*5.6)+.11*np.sin(z*5.01)*np.exp(-t*9))
    x+=noise(t,162,1070)*.056*np.exp(-t*41)
    add(at,x*env(t,d,.011,.11)*np.exp(-t*1.82),g,-.024,.11,music)

def brush(at,d,g,p):
    t=time(d)
    x=(noise(t,1320,5670)*.57+noise(t,670,1150)*.42)*(.7+.3*np.sin(TAU*24*t))
    add(at,x*np.sin(np.pi*t/d)**1.9,g,p,.24,music)

# D major 6/9. A sparse three-note signature, repeated in the outro.
for a,ns,v,d in [
 (.11,[50,57,61,66,76],.102,2.65),
 (1.77,[47,54,57,62,66],.111,1.77),
 (2.83,[52,59,62,66],.077,.80),
 (4.14,[45,55,61,66],.093,.76),
 (5.03,[50,57,61,66,69],.109,1.19),
 (6.35,[54,61,64,69],.093,1.66),
 (7.78,[51,57,62,66],.094,.63),
 (8.43,[52,59,62,66,71],.118,1.81),
 (9.65,[55,62,66,71],.066,.95),
 (10.49,[45,55,59,61,66],.10,1.45),
 (11.88,[49,55,58,64],.086,1.02),
 (13.63,[50,57,61,66,71,76],.115,2.47)]:
    chord(a,ns,v,d)
for a,n,v,d in [
 (.615,78,.126,1.58),(.981,81,.111,1.44),(1.813,76,.136,1.58),
 (2.636,74,.096,.73),(3.125,71,.126,.68),
 (4.29,73,.107,.57),(4.658,76,.102,.64),
 (5.06,78,.124,.57),(5.54,81,.106,.76),(6.07,83,.081,.42),
 (6.365,81,.142,.42),(6.838,76,.115,.41),(7.335,74,.119,.42),(7.822,75,.092,.46),
 (8.44,78,.153,1.31),(9.222,76,.129,1.26),(9.993,74,.097,.55),
 (10.52,73,.111,.53),(11.107,71,.081,.69),(11.858,69,.117,.82),
 (12.42,73,.088,.59),(13.657,78,.138,1.53),(14.02,81,.122,1.22),(14.54,86,.116,1.5)]:
    piano(a,n,v,d,.12+.14*np.sin(a*2))
for a,n,d in [(1.792,35,1.14),(2.792,40,.91),(4.115,33,.71),(5,38,.88),(5.79,45,.51),(6.335,42,.88),(7.315,35,.76),(7.82,39,.57),(8.44,40,1.21),(9.691,35,.68),(10.5,33,.72),(11.33,40,.51),(11.85,33,.82),(12.46,37,.47),(13.63,38,1.71)]:
    bass(a,n,.165,d)
for i in range(16):
    t=5+i*.5
    brush(t+.126,.29,.013 if i%2 else .008,(-1)**i*.32)
    if i%2:
        h=time(.29)
        add(t,noise(h,2700,9400)*np.exp(-h*24)*env(h,.29,.003),.017,.36,.18,music)
# Street bed. Motor car receding to the right, muted two-tone bicycle bell.
for p in [-.7,.7]:
    t=time(3.92)
    add(0,(noise(t,60,400)*.82+noise(t,490,2620)*.24)*env(t,3.92,.15,1.89),.022,p,.13)
t=time(2.83)
z=TAU*np.cumsum(93.-18*np.tanh((t-.97)*2)+1.22*np.sin(8*t))/R
add(0,(.37*np.sin(z)+.21*np.sin(z*2)+noise(t,240,1240)*.31)*np.exp(-((t-.94)/.72)**2)*env(t,2.83,.21,.6),.094,.79*np.tanh(2*(t-.8)),.28)
for a,g in [(.29,.052),(.436,.036)]:
    t=time(1.56)
    bell=sum(v*np.sin(TAU*t*f)*np.exp(-t*dec) for v,f,dec in [(1,1568,3.5),(.72,1572,4),(.27,3581,6),(.113,4393,11)])
    add(a,bell*env(t,1.56,.0013),g,-.39,.39)
# Paper sliding and the tiny percussive transients of a roller.
def sweep(at,d,g,p0,p1,high=1.):
    t=time(d)
    phase=t/d
    x=noise(t,105,360)*.66+noise(t,580*high,2330*high)*.27+noise(t,2100,6900)*.072
    add(at,x*np.sin(np.pi*phase)**2.36,g,p0+(p1-p0)*phase,.16)

def tap(at,g,p=0,tone=1.):
    t=time(.178)
    x=.84*noise(t,160,1800)*np.exp(-t*232)+.32*noise(t,1600,8400)*np.exp(-t*325)
    for f,v,d in [(182,.7,48),(331,.63,74),(769,.46,126),(1305,.22,111),(2506,.25,177)]:
        x+=v*np.sin(t*TAU*f*tone)*np.exp(-t*d)
    add(at,x*env(t,.178,.0004),g,p,.24)

def slide(at,d,g,p):
    t=time(d)
    x=noise(t,530,3450)*(.57+.43*noise(t,9,70))+.19*noise(t,3400,9900)
    add(at,x*np.sin(t*np.pi/d)**.84,g,p,.12)
    tap(at+d-.052,g*1.81,p,.86)

def thud(at,g,f=87):
    t=time(.46)
    x=np.sin(TAU*f*(.68*t+.011*(1-np.exp(-t/.016))))*np.exp(-t*11.)
    add(at,x*env(t,.46,.0025),g,0,.16)

def servo(at,d,g,p0,p1,base):
    t=time(d); u=t/d
    speed=np.clip(np.sin(np.pi*u)*1.37,0,1)
    phase=TAU*np.cumsum(base*(.54+.47*speed+.006*np.sin(TAU*19*t)))/R
    x=.59*np.sin(phase)+.35*np.sin(phase*2)+.128*np.sin(phase*4)+.141*np.sin(phase*6)+noise(t,330,2870)*.33
    x*=speed*(.91+.09*np.cos(phase*.25))
    add(at,x,g,p0+(p1-p0)*(.5-.5*np.cos(np.pi*u)),.12)

if model:
    sweep(.91,.78,.065,-.26,.27)
    slide(1.37,.313,.034,.1)
    slide(1.84,.598,.046,.04)
    servo(1.913,.62,.055,.04,0,157)
    tap(2.49,.11,0,.94)
    sweep(2.47,.28,.05,0,.42)
    tap(3.081,.24,.32,1.)
    tap(3.109,.18,.33,.69)
    thud(3.096,.225,109)
    tap(3.268,.118,.18,1.31)
    thud(3.44,.211,69)
    for a,p in [(3.51,.59),(4.25,-.56)]:
        sweep(a,.486,.101,p,-p,1.3)
        servo(a,.48,.036,p,-p,406)
        tap(a+.425,.093,-p,1.68)
    sweep(4.786,.48,.10,-.23,.26)
    tap(5.23,.089,-.24,1.32)
    # Three compressed-air bursts follow the paint front in the picture.
    for i,a in enumerate([5.807,6.807,7.807]):
        tap(a,.088,-.27,1.48-.16*i)
        t=time(.56)
        jet=noise(t,3100,10000)*.49+noise(t,870,2330)*.69
        jet*=1+.08*noise(t,11,48)
        add(a+.024,jet*env(t,.56,.09,.23),.041,-.34+1.19*t,.17)
        sweep(a+.01,.56,.061,-.32,.48)
        tap(a+.56,.061,.32,1.14)
    sweep(8.81,.478,.085,.32,-.24)
else:
    sweep(1.245,.93,.065,-.26,.27)
    slide(1.706,.413,.034,.1)
    slide(2.424,.782,.046,.04)
    servo(2.526,.808,.055,.04,0,157)
    tap(3.24,.102,0,.94)
    sweep(3.24,.316,.05,0,.42)
    tap(3.898,.24,.32,1.)
    tap(3.925,.18,.33,.69)
    thud(3.914,.225,109)
    tap(4.084,.118,.18,1.31)
    servo(4.163,.78,.072,-.61,.65,268)
    sweep(4.234,.845,.06,-.42,.6)
    tap(4.916,.132,.53,.88)
    thud(5.007,.236,69)
    for a,p in [(5.083,.59),(5.813,-.56)]:
        sweep(a,.486,.101,p,-p,1.3)
        servo(a,.48,.036,p,-p,406)
        tap(a+.425,.093,-p,1.68)
    sweep(6.342,.392,.095,-.2,.2)
    for i in range(3):
        a=6.676+i*.50
        slide(a,.208,.054,-.1)
        sweep(a-.018,.223,.076,.54,-.54)
        tap(a+.146,.124,-.24,1.37-i*.061)
        thud(a+.148,.10)
    sweep(8.275,.346,.066,.33,-.32)
    tap(8.42,.112,-.22,1.64)
slide(9.133,.19,.022,.31)
sweep(10.267,.328,.072,-.2,.27)
tap(10.491,.132,.02,.75)
# Each lateral traverse is a half-period of the printer head's sinusoid.
for i in range(6):
    a=10.53-1/(1.17*4)+i/(1.17*2)
    p=.46*(-1)**i
    servo(a,.425,.049 if i<5 else .033,-p,p,233+(i%2)*48)
    tap(a+.404,.062,p,1.11)
for i,a in enumerate([10.5,11.244,11.957]):
    servo(a,.897,.056,0,.06,112)
    slide(a+.085,.799,.027,.025)
    for j in range(12):
        tap(a+.133+j*.053,.012,.09,1.14+rng.random()*.18)
tap(12.928,.149,0,.82)
slide(12.82,.32,.041,.12)
tap(13.113,.069,.24,1.57)
sweep(13.193,.798,.12,-.35,.32)
thud(13.637,.235,78)
tap(13.674,.104,-.06,.71)
slide(13.769,.52,.024,.12)
# Small studio reflections, separately decorrelated stereo tails.
mix=fx+music
for ch in range(2):
    t=time(1.74)
    h=noise(t,180,5600)*np.exp(-t/.36)*np.minimum(1,t/.024)
    h/=np.linalg.norm(h)
    h[round(.033*R)]+=.33
    n=2**20
    mix[:,ch]+=np.fft.irfft(np.fft.rfft(room[:,ch],n)*np.fft.rfft(h,n),n)[:len(room)]
mix*=env(time(16),16,.018,.56)[:,None]
mix=.905*np.tanh(1.42*mix)
with wave.open(str(out/'score.wav'),'wb') as w:
    w.setparams((2,2,R,0,'NONE',''))
    w.writeframes(np.asarray(mix*32767,dtype='<i2').tobytes())
print('peak',abs(mix).max(),'rms',np.sqrt((mix**2).mean()))
