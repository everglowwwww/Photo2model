#include <metal_stdlib>
using namespace metal;
typedef float2 V;
typedef float3 C;
typedef array<texture2d<float>,12> Atlas;
constexpr sampler lin(coord::normalized,address::clamp_to_edge,filter::linear,mip_filter::linear);
constant float PI=3.14159265;
constant C warm=C(1,.77,.48);
float sat(float x){return clamp(x,0.f,1.f);}
float sq(float x){return x*x;}
float e(float a,float b,float t){return smoothstep(a,b,t);}
float beat(float a,float b,float t){
 float x=sat((t-a)/(b-a));return x*x*x*(x*(6*x-15)+10);
}
float ease(float x){return 1.-powr(1.-sat(x),3.);}
float ga(float x){return exp(-x*x);}
V rot(V p,float a){float c=cos(a),s=sin(a);return V(c*p.x-s*p.y,s*p.x+c*p.y);}
float rand(V p){C q=fract(p.xyx*C(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(V p){
 V i=floor(p),d=fract(p);d=d*d*(3.-2.*d);
 return mix(mix(rand(i),rand(i+V(1,0)),d.x),mix(rand(i+V(0,1)),rand(i+1.),d.x),d.y);
}
float box(V p,V h,float r=0){V q=abs(p)-h+r;return min(max(q.x,q.y),0.f)+length(max(q,0.f))-r;}
bool inside(V uv){return all(uv>=0.)&&all(uv<1.);}
C pic(Atlas a,int id,V uv,float l=0){return a[id].sample(lin,uv,level(max(0.f,l))).rgb;}
float ink(Atlas a,V p,float y,float w,float h,float lod=0){
 if(!inside(p))return 0;
 return pic(a,11,(p*V(w,h)+V(0,y))/V(2048,1024),lod).r;
}
// World coordinates increase downward on the desk. Focus is fixed on the target plane.
struct Cam { C eye,dir; };
Cam camera(V xy,V target,float span,float roll,float pitch,float lens,V aperture,float focus){
 C right=C(rot(V(1,0),roll),0);
 C down=C(rot(V(0,cos(pitch)),roll),-sin(pitch));
 C front=normalize(cross(right,down));
 C center=C(target,0);
 C pos=center+front*lens*span;
 C ray=(xy.x*right+xy.y*down)-front*lens;
 C offset=(aperture.x*right+aperture.y*down)*span;
 return {pos+offset,normalize(ray-offset/(span*focus))};
}
V plane(Cam r,float z){return r.eye.xy+r.dir.xy*((z-r.eye.z)/r.dir.z);}
float sun(V p,float t){
 float f=dot(p,V(.73,-.62))+.047*sin(1.2*t)+.019*sin(p.y*6.+t);
 return .64*ga((f+.55)*4.8)+.36*ga((f+.23)*8.)+.38*ga((f-.63)*5.);
}
C green(V p,float t,float lod){
 V grid=abs(fract(p*14.+.5)-.5), big=abs(fract(p*2.8+.5)-.5);
 float line=(1.-e(.002,.015+.003*lod,min(grid.x,grid.y)))*.068+(1.-e(0.,.005,min(big.x,big.y)))*.09;
 C col=C(.048,.207,.156)+line*C(.93,1,.72)+.032*(noise(p*2.)-.5)+.04*(noise(p*820.)-.5);
 return col*(.95+.15*noise(p*3.))+.24*sun(p,t)*warm;
}
// Fiber print stock, with a separate coated emulsion and letterpress margin.
C paper(Atlas a,V p,float t,float lod,int id){
 C base=C(.97,.921,.805)+.048*(noise(p*1050.)-.5);
 V uv=p/V(1,1.253)+V(.5,.54);
 if(inside(uv)){
   C c=pic(a,id,uv,lod);
   if(id==3)c=powr(c,C(1.09))*C(.99,.97,.955);
   float refl=ga((p.x-.28*p.y+.50-.07*t)*16.);
   return c*.972+warm*(.014+.046*refl)+.027*(noise(p*1400.)-.5);
 }
 float txt=ink(a,(p-V(-.49,.619))/V(.99,.073),id==3?0:130,2048,128,lod+.17);
 return mix(base,C(.118,.108,.081),txt);
}
C visit(Atlas a,V q,float t,V aperture){
 float pull=beat(1.08,2.31,t),feed=beat(2.35,3.52,t);
 float s=mix(.48+.135*t,2.79,pull)-.22*feed;
 V target=mix(V(-.038+.008*t,.27-.044*t),V(.014,.015),pull)+V(.045,1.125)*feed;
 float tilt=mix(.15,.265,pull)+feed*.19;
 Cam cam=camera(q,target,s,mix(-.092,.03,pull)-.074*feed,tilt,1.74,aperture*.028,1.);
 float lod=log2(s)+.18;
 V g=plane(cam,-.032);
 C c=green(g,t,lod);
 // Archival envelope behind the print, at the side of the cutting mat.
 V fld=rot(plane(cam,-.014)+V(1.31,.18),.14)/V(1.25,.81)+.5;
 float edge=box(fld-.53,V(.464,.402),.046);
 c*=.48+.52*e(-.03,.06,edge);
 if(inside(fld)){float4 envelope=a[9].sample(lin,fld,level(max(0.f,lod)));c=mix(c,mix(envelope.rgb*C(.89,.86,.80),C(.14,.112,.067),ink(a,(fld-V(.14,.46))/V(.299,.09),130.,740.,133.,1.)),envelope.a);}
 float lift=.018*sin(feed*PI);
 V p=rot(plane(cam,lift)-V(.052*feed,1.55*feed),mix(-.085,0.,beat(2.26,2.66,t)));
 float d=box(p,V(.548,.738),.007);
 c*=.4+.60*e(-.014,.065,box(p-V(.013,.014),V(.546,.738),.007));
 if(d<0.)c=paper(a,p,t,lod,3)*(.91+.115*sun(p,t))+.021*warm;
 c+=warm*(.125*ga((g.x-.54*g.y+.71-.124*t)*8.2)+.07*ga((g.x-.54*g.y+.94-.124*t)*11.));
 V pr=plane(cam,.157);
 V printer=(pr-V(-1.36,.825))/V(2.72,1.397);
 c*=.48+.52*e(0.,.12,.838-pr.y)+.52*e(2.14,2.3,pr.y);
 if(inside(printer)){
    float4 obj=a[8].sample(lin,printer,level(.25));
    obj.rgb*=.58+.42*e(-.002,.004,box(printer-V(.671,.347),V(.023,.034),.005));
    float f=ink(a,(printer-V(.133,.178))/V(.28,.174),267,740,278,1.15);
    C shell=mix(obj.rgb,C(.13,.1,.09),f);
    shell*=C(1.01,.946,.89)*(.91+.26*sun(pr,t));
    c=mix(c,shell,obj.a);
 }
 return c;
}
// A physical keycap, rim and translucent pilot lamp. SDF in panel coordinates.
float capdist(C p,C h,float radius){
 C q=abs(p)-h+radius;
 return min(max(q.x,max(q.y,q.z)),0.f)+length(max(q,0.f))-radius;
}
float button(C p,float press){
 float idx=clamp(round(p.x/1.18),-2.f,0.f);
 p.x-=idx*1.18;p.z-=.03-(idx>-.5?press*.183:0.);
 return capdist(p,C(.46,.454,.245),.105);
}
C panel(V q,float t,V aperture){
 float k=(t-3.4)/.85;
 float press=e(3.825,3.916,t)-e(4.008,4.125,t);
 float glow=e(4.067,4.11,t);
 float span=4.06+1.75*beat(3.882,4.157,t);
 V target=V(-1.06+.54*ease(k)-1.16*beat(3.874,4.15,t),.015);
 Cam cam=camera(q,target,span,-.142+.085*k,.53+.12*k,1.73,aperture*.042,.966);
 C ro=cam.eye,rd=cam.dir;
 V p=plane(cam,0);
 float idx=clamp(round(p.x/1.18),-2.f,0.f);
 V b=p-V(idx*1.18,0);
 float cut=box(b,V(.501,.505),.13);
 float grain=rand(floor(p*293.))-.5;
 float frame=box(p-V(-1.785,0),V(2.54,.773),.178);
 C c=C(.827,.743,.648)*(1.+grain*.064);
 c*=1.-.055*e(.0,.06,-frame)-.50*ga(frame*90.)+.165*ga((frame-.025)*82.);
 float slot=box(V(p.x+1.615,p.y+1.19+.224*clamp(round((-p.y-1.19)/.224),0.f,5.f)),V(2.25,.069),.067);
 c*=1.-.936*(1.-e(-.013,0.,slot))+.21*ga((slot-.014)*53.);
 c*=.12+.88*e(-.003,.018,cut);
 c*=.6+.4*e(-.01,.07,cut);
 c*=1.-.32*(1.-e(-.08,.03,box(b-V(.106,.154)*(1.-press*.65),V(.46,.44),.105)));
 V l=p+V(3.57,0);
 float lamp=box(l,V(.44,.341),.113);
 c*=.3+.7*e(-.037,-.018,abs(lamp+.017)-.048);
 if(lamp<.004){
  float fluting=.88+.12*cos(154.*l.x)*cos(144.*l.y);
  c=(C(.37,.216,.065)+glow*C(1.05,.55,.036)*(.37+1.38*ga(length(l)*4.3)))*fluting;
  c+=ga((lamp+.048)*100.)*.34;
  c+=C(1,.89,.7)*.49*ga((l.y+.26+.15*l.x)*53.);
 }
 c+=glow*C(.28,.127,.013)*ga(length(l)*1.84);
 if(p.x<.81&&p.x>-3.16&&abs(p.y)<1.16){
  C x=ro+rd*((.28-ro.z)/rd.z);
  for(int i=0;i<24;i++){
    float d=button(x,press);
    if(d<.00035){
     float epsilon=.0003;
     C n=normalize(C(button(x+C(epsilon,0,0),press)-d,button(x+C(0,epsilon,0),press)-d,button(x+C(0,0,epsilon),press)-d));
     C refl=reflect(rd,n);float speckle=rand(floor(x.xy*351.))-.5;
     float diff=.66+.39*dot(n,normalize(C(-.42,-.6,1)));
     C pigment=x.x>-.6?C(.658,.206,.11):C(.725,.64,.545);
     c=pigment*diff*(.98+.062*speckle);
     c+=warm*(.49*ga((refl.x+.54)*8.)+.22*ga((refl.y+.42)*9.)+.21*powr(1.-sat(dot(n,-rd)),2.));
     c+=.064*ga((refl.x-.17)*4.);
     c*=.56+.44*e(-.02,.10,x.z);
     break;
    }
    x+=d*rd;
    if(x.z<-.02)break;
  }
 }
 return c*(.88+.20*ga((p.x*.46-.74*p.y+1.1-.62*k)*1.72))+.12*warm*ga((p.x*.46-.74*p.y+1.14-.62*k)*2.5);
}
// Calibrated coordinates of the printer's front panel. The carriage and
// transparent lid sit on separate planes in front of its cylindrical rails.
V rail(V p){return V(p.x,p.y+.046*(p.x-530.));}
C body(Atlas a,V p,float x,float t,float lod){
 V h=rail(p); C c=pic(a,2,p/V(1000,625),lod);
 if(h.x>199.&&h.x<830.&&h.y>116.&&h.y<240.){
  V center=V(537,171.5);
  V local=h-center;
  V piece=local-V(x,0);
  float mask=box(piece,V(38.1,36.),5.);
  mask=min(mask,box(piece-V(-2,7),V(53.,16.),9.));
  mask=min(mask,box(piece-V(-1,6),V(41.5,23.),6.));
  float back=box(local,V(69,46),10.);
  if(back<4.){
    V r=V(380.+(h.x-537.)*.70,h.y);
    r.y-=.046*(r.x-530.);
    C clean=pic(a,2,r/V(1000,625),lod);
    c=mix(c,clean*(1.-.045*local.x/65.),1.-e(-6.,4.,back));
  }
  c*=1.-.57*ga((piece.x-10.)/52.)*ga((piece.y-14.)/33.);
  if(mask<1.){
    V at=p-V(x,-x*.046);
    C head=pic(a,2,at/V(1000,625),lod);
    c=mix(c,head*(.995+.19*cos(x*.024)),1.-e(-1.,1.,mask));
  }
  c+=C(.14,.117,.085)*ga((h.y-183.-2.*cos(t*6.))/.95)*ga((piece.x-86.)/69.);
 }
 float window=box(h-V(526.,176.),V(355.,80.),13.);
 c+=e(0.,5.,-window)*C(.134,.109,.085)*ga((p.x+.42*p.y-215.-168.*(t-10.))/74.);
 return c;
}
C railshot(Atlas a,V q,float t,V ap){
 float k=(t-4.25)/.75;
 float head=mix(-123.,181.,beat(4.18,4.93,t));
 float scale=345.-94.*k-184.*beat(4.78,5.12,t);
 Cam cam=camera(q,V(515.+112.*k,174.-4.*k),scale,.094-.129*k,-.19,2.,ap*.039,1.);
 V pt=plane(cam,0);
 C c=body(a,pt,head,t,0.);
 c+=warm*.095*ga((pt.x+pt.y*.5-440.-340.*k)/29.);
 return c*(.79+.29*e(4.25,4.5,t))*(1.-.8*beat(4.896,5.025,t));
}
C wheel(Atlas a,V q,float t,V ap){
 float k=t-5.;
 float grow=beat(4.99,5.39,t);
 float size=.51+.445*ease(k/.5)+.058*k;
 Cam cam=camera(q,V(.5,.47),size,.037*(1.-grow)-.02*beat(6.,6.5,t),.04*(1.-grow),2.,ap*.028,1.);
 V uv=plane(cam,0.);
 uv.y=.47+(uv.y-.47)/.625;
 V d=(uv-V(.5,.472))*V(1,.625);
 V o=(V(.475,.751)+d*V(.605,.481));
 V b=(V(.449,.747)+d*V(.564,.451));
 C real=pic(a,3,o),plastic=pic(a,4,b),macro=pic(a,1,uv);
 // The macro insert occupies a small stop at mid-travel. The ink edge and
 // shutter are separated by a physical shadow, masking the shot changes.
 float x=1.17-1.34*beat(5.015,5.58,t)+1.34*beat(5.80,6.305,t);
 float dist=uv.x-x;
 C c=mix(t<5.7?real:plastic,macro,e(-.004,.004,dist));
 float speed=ga((t-5.30)*6.)+ga((t-6.054)*6.);
 c*=1.-.68*ga((dist-.025)*18.)*speed;
 c+=warm*.53*ga(dist*165.)*speed;
 c+=warm*.07*ga((dist+.105)*9.)*speed;
 return c*(.32+.68*e(5.,5.109,t));
}
// Four exposures, one camera axis. A print carrier clicks through detents.
C proofs(Atlas a,V q,float t,V ap){
 float k=t-6.3333333;
 float index=beat(6.685,6.878,t)+beat(7.186,7.38,t)+beat(7.685,7.884,t);
 // Match the previous shot's final film gate to the first proof before pulling back.
 float pull=beat(6.333333,6.79,t);
 float span=mix(.582,2.76,pull)-.14*beat(7.77,8.46,t);
 V look=V(1.19*index-.051,mix(.2589,-.014,pull));
 Cam cam=camera(q,look,span,-.019+.019*k,.09*pull-.084*k,2.1,ap*.013,1.);
 V p=plane(cam,.0);
 float lod=log2(span)-.5;
 float n=clamp(round(p.x/1.19),0.f,3.f);
 V local=p-V(n*1.19,0);
 float d=box(local,V(.548,.737),.008);
 C col=green(p,t,lod)*.82;
 col*=.42+.58*e(-.012,.061,box(local-.012,V(.548,.738),.007));
 if(d<0.){
   V uv=local/V(1,1.25)+V(.50,.539);
   C base=C(.964,.919,.811)+.032*(rand(floor(local*1248.))-.5);
   V xy=(local-V(-.477,.611))/V(.948,.084);
   float text=ink(a,xy,575.+n*108.,1060.,104.,lod);
   col=inside(uv)?pic(a,int(n)+4,uv,lod):mix(base,C(.091,.197,.156),text);
   col+=.033*warm*ga((local.x+.25*local.y+.31-.52*k)*6.);
   col*=1.-.32*sat(abs(index-n));
 }
 return col*(.954+.098*sun(p,t));
}
C study(Atlas a,V q,float t,V ap){
 bool canopy=t<9.20;
 float s=canopy?(.54+.097*(t-8.42)):(.521+.227*ease((t-9.2)/1.63));
 V target=canopy?V(.243+.071*(t-8.42),.21):V(.733-.105*(t-9.2),.43+.146*(t-9.2));
 float angle=canopy?-.119+.095*(t-8.42):.061-.073*(t-9.2);
 V coord=target+rot(q,angle)*s*V(1,.8);
 // A moving focal plane over the canopy lettering, then the apron and pail.
 float focal=canopy?(.235-.071*e(8.36,9.16,t)):(.337+.40*beat(9.52,10.42,t));
 float off=abs(coord.y-focal+.15*(coord.x-target.x));
 float blur=.0001+min(.013,off*off*.094);
 C c=pic(a,7,coord+ap*blur);
 float highlight=ga((coord.x-.41*coord.y+.11-1.06*(canopy?t-8.38:t-9.16))*7.);
 c+=warm*(highlight*.082+.021);
 return c;
}
C printout(Atlas a,V q,float t,V ap){
 float k=t-10.5;
 float progress=.052+.948*(.34*beat(10.46,11.44,t)+.357*beat(11.19,12.13,t)+.303*beat(11.91,12.96,t));
 float travel=beat(10.54,12.75,t), land=e(12.75,13.21,t);
 float stretch=beat(13.13,13.68,t);
 float width=mix(595.,977.,ease(k/2.63))-24.*land-714.*stretch;
 V center=mix(V(513,249),V(506,313),ease(k/2.54))+V(26.,95.)*stretch;
 Cam cam=camera(q,center,width,.068*(1.-travel)-.006-.062*stretch,.032-.056*travel,2.4,ap*.026,1.);
 V p=plane(cam,0.);
 V uv=p/V(1000,625);
 float dx=(175.*sin(2.*PI*(t-10.53)*1.17))*(1.-beat(12.20,12.98,t));
 if(p.y<300.+.055*(245.-p.x)+.7||p.x<215.||p.x>930.){
   return body(a,p,dx,t,-.04);
 }
 C ground=pic(a,2,uv);
 float line=299.95-.05535*(p.x-245.);
 float v=(p.y-line)/(310.+(p.x-245.)*.043);
 float left=245.+26.*v, right=796.+105.*v;
 float u=(p.x-left)/(right-left);
 // The plane of the mat has regular half-inch divisions behind the emerging sheet.
 V grid=V((p.x-10.-.19*(p.y-470.))/(13.3+.003*(p.y-470.)),(p.y-line)/(12.42+.0032*(p.y-line)));
 V dots=abs(fract(grid+.5)-.5);
 C mat=C(.091,.201,.11)+C(.12,.105,.071)*(1.-e(.012,.054,min(dots.x,dots.y)))+.020*(noise(p*1.7)-.5);
 mat+=warm*(.35*ga((p.x-1.06*p.y+320.)/91.)+.13*ga((p.x-p.y+161.)/34.));
 mat*=.40+.6*e(.02,.19,v);
 ground=mix(ground,mat,e(-.046,-.008,min(u,1.-u)));
 // Perspective-correct travel along the print bed. Ray intersection with
 // a flexible cylindrical surface approximates paper curling off the roller.
 float feed=progress;
 float b=feed;
 float lift=0.,r=0.;
 float flex=.052*(1.-land)+.016*land+.013*sin(52.*(t-12.94))*ga((t-13.02)/.18);
 for(int j=0;j<4;j++){
   r=v+lift;
   float x=sat(r/max(.01,b));
   lift=(flex*(.29+.77*powr(sat(u),4.))*powr(x,4.)+.017*ga((r-.043)*15.)) * e(0.,.15,b);
 }
 float len=feed*(1.-.026*e(0.,1.,feed));
 float curl=powr(sat((u-.90)/.10),2.)*powr(sat(r),6.)*.023;
 float edge= (v-len+curl)*307.;
 float side=min(u,1.-u)*560.;
 float soft=2.+310.*abs(lift);
 float cover=e(-soft,soft,min(side+2.,-edge+soft*.58));
 C c=ground*(1.-.71*cover);
 float z=1.-len+r+curl;
 if(z<=1.&&u>=0.&&u<=1.){
    // Surface UVs are the projective quadrilateral of the approved print.
    float flexU=u-.003*lift;
    float X=mix(247.+26.*z,795.+102.*z,flexU);
    float Y=299.95-.05535*(X-245.)+z*(294.+(X-245.)*.045);
    Y-=powr(sat((u-.88)/.12),2.)*powr(z,6.)*15.+2.;
    C paperColor=pic(a,2,V(X/1000.,Y/625.));
    float ripple=ga((r-.08)*9.);
    float spec=ga((u-.24*r-.11-.74*progress)*10.);
    c=paperColor*(.61+.39*e(0.,.091,v))*(1.+.08*ripple-.048*ga((r-.163)*13.));
    c+=warm*spec*.064*e(.01,.13,v);
    if((1.-z)*310.<1.6||side<1.6)c=C(.958,.86,.711);
 }
 return c;
}
C titleframe(Atlas a,V xy,float t,V ap){
 float fly=1.-powr(ease((t-13.6167)/1.03),1.23);
 float settle=beat(13.71,15.45,t);
 float span=1.-.777*fly-.012*(1.-settle);
 Cam cam=camera(xy,V(.5+.199*fly,.3125-.046*fly),span,.052*fly,-.045*fly,2.,ap*.005,1.);
 V uv=plane(cam,0)*V(1.,1.6);
 C col=pic(a,0,uv);
 float glint=ga((uv.x+.24*uv.y-1.55+1.47*fly)*9.);
 col+=glint*warm*(.125*fly+.042*(1.-settle));
 col+=.035*warm*ga((uv.x+.15*uv.y-.1+.073*cos((t-13.62)*1.45))*6.)*(1.-settle);
 return col;
}
#ifdef MODEL_CUT
// Keep the picture plane fixed as three airbrush passes coat the kit.
C spray(Atlas a,V q,float t,V ap){
 float k=t-4.766667;
 float pull=beat(0.,.59,k),push=beat(4.05,4.63,k);
 float s=mix(.582,2.28,pull)-.016*k-.76*push;
 V target=mix(V(-.051,.308),V(-.38,-.003),pull)+V(.50,.072)*push;
 Cam cam=camera(q,target,s,-.018+.031*pull-.01*k,.045*pull,2.4,ap*.01,1.);
 V p=plane(cam,0.);
 C c=green(p,t,log2(s))*(.83+.24*sun(p,t));
 float d=box(p,V(.528,.652),.004);
 c*=.33+.67*e(-.004,.052,box(p-V(.018,.019),V(.53,.65),.004));
 float pass=clamp(floor(k-.026),0.f,3.f);
 float u=beat(.014,.58,k-.026-pass);
 if(d<0.){
    V uv=p/V(1.,1.25)+.5;
    if(inside(uv)){
      float grain=noise(uv*V(340.,500.))-.5;
      float mist=noise(uv*V(19.,21.))-.5;
      float axis=pass==2.?1.-uv.y:uv.y;
      float delta=u*1.6-.31-axis+.22*(uv.x-.5)+.09*mist+.102*grain;
      float coat=e(-.064,.064,delta);
      c=mix(pic(a,max(4,int(pass)+3),uv),pic(a,int(pass)+4,uv),coat);
      if(pass>0.)c+=warm*ga(delta*12.)*(.19+.26*grain);
      c+=warm*.03*ga((uv.x-.26*uv.y-.17*k)*10.);
    }else c=C(.97,.904,.78)+.024*(rand(floor(p*1500.))-.5);
 }
 // Letterpress legends on the cutting mat, outside the image area.
 if(p.x<-.54){
    float x=p.x+1.264;
    float f=e(.27,.57,k);
    V top=V(x/.556,(p.y+.233)/.088);
    float ti=inside(top)?pic(a,11,(top*V(680,96)+V(940,0))/V(2048,1024)).r:0.;
    float n=clamp(floor(k-.235),0.f,3.f);
    float snap=fract(k-.235);
    float raise=k<1.0||k>3.97?0.:ga((snap-.975)*18.)-ga((snap-.02)*18.);
    V lab=V(x/.624,(p.y+.085+.032*raise)/.135);
    float txt=inside(lab)?pic(a,11,(lab*V(680,110)+V(1092,575+n*110))/V(2048,1024)).r:0.;
    float rule=1.-e(.0012,.0023,abs(p.y-.108));
    float line=step(0.f,x)*step(x,.615)*rule;
    c=mix(c,C(1,.903,.716),sat(ti+txt*(1.-abs(raise)*.67)+line)*f);
    for(int i=0;i<4;i++){
      C chip=i==0?C(.75,.73,.7):i==1?C(.56,.225,.16):i==2?C(.94,.62,.26):C(.54,.385,.27);
      float radius=i==int(n)?.028:.018;
      float ds=length(V(x-.036-.111*i,p.y-.19));
      if(i==int(n))c=mix(c,C(1,.91,.72),ga((ds-.036)*520.)*f);
      c=mix(c,chip,(1.-e(radius-.001,radius+.001,ds))*f);
    }
 }
 return c;
}
int shot(float t){
 if(t<2.6)return 0;
 if(t<3.433333)return 1;
 if(t<4.766667)return 2;
 if(t<9.2)return 3;
 if(t<10.5)return 4;
 if(t<13.616667)return 5;
 return 6;
}
C draw(Atlas a,V xy,float t,V ap,int seg){
 if(seg==0)return visit(a,xy,t*3.416667/2.6,ap);
 if(seg==1)return panel(xy,t+.816667,ap);
 if(seg==2)return wheel(a,xy,t+1.566667,ap);
 if(seg==3)return spray(a,xy,t,ap);
 if(seg==4)return study(a,xy,t,ap);
 if(seg==5)return printout(a,xy,t,ap);
 return titleframe(a,xy,t,ap);
}
#else
int shot(float t){
 if(t<3.416667)return 0;if(t<4.25)return 1;if(t<5.)return 2;
 if(t<6.333333)return 3;if(t<8.416667)return 4;if(t<9.2)return 5;
 if(t<10.5)return 6;if(t<13.616667)return 7;return 8;
}
C draw(Atlas a,V xy,float t,V ap,int seg){
 if(seg==0)return visit(a,xy,t,ap);
 if(seg==1)return panel(xy,t,ap);
 if(seg==2)return railshot(a,xy,t,ap);
 if(seg==3)return wheel(a,xy,t,ap);
 if(seg==4)return proofs(a,xy,t,ap);
 if(seg==5||seg==6)return study(a,xy,t,ap);
 if(seg==7)return printout(a,xy,t,ap);
 return titleframe(a,xy,t,ap);
}
#endif
kernel void cinema(Atlas tex [[texture(0)]],constant uint4 &info [[buffer(0)]],
  device uchar4 *out [[buffer(1)]],uint2 id [[thread_position_in_grid]]){
 float t=(info.z+.5)/60.;
 int segment=shot(t);
 V pos=(V(id)+.5-.5*V(info.xy))/float(info.x);
 float seed=rand(V(id)+.5);
 int samples=int(info.w);
 C accum=0;
 for(int i=0;i<samples;i++){
   float f=(float(i)+.5)/float(samples);
   float angle=2.399963*i+seed*6.283185;
   V lens=V(cos(angle),sin(angle))*sqrt(f);
   V shift=fract(V(i)*V(.75487767,.56984029)+V(seed,seed*.43))-.5;
   float dt=(f-.5)*.66/60.;
   C col=draw(tex,pos+shift/float(info.x),t+dt,lens,segment);
   accum+=col*col;
 }
 C c=sqrt(accum/float(samples));
 // Fine-grain emulsion, soft corner shading, warm film-stock shoulder.
 float amount=1.-e(13.62,14.82,t);
 c+=warm*.21*ga((t-13.62)/.062)*ga((pos.x+pos.y*.25-.18)*2.1);
 c*=1.-amount*.39*dot(pos,pos);
 c+=C(.015,.008,.002)*amount;
 c+=amount*.021*(rand(V(id)+float(info.z)*.231)-.5)*(.5+c.g);
 out[id.y*info.x+id.x]=uchar4(uchar3(saturate(c)*255.+.5),255);
}
