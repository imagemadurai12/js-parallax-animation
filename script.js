document.addEventListener('scroll',()=>
{
    let scrollVal=window.scrollY;
    // console.log(scrollVal);

    let nav=document.querySelector('nav');
    let moon=document.querySelector('.moon');
    let earth=document.querySelector('.earth');
    let bsOne=document.querySelector('.bsOne');
    let bsTwo=document.querySelector('.bsTwo');
    let bsThreee=document.querySelector('.bsThree');
    let bsFour=document.querySelector('.bsFour');
    let bsFive=document.querySelector('.bsFive');
    let bsSix=document.querySelector('.bsSix');
    let bannerText=document.querySelector('.bannerText');

    if(scrollVal>250)
    {
        nav.style.background='#1c0098';
    }else{
        nav.style.background='#947CFF';        
    }

   bannerText.style.marginTop=scrollVal*0.7+'px';
   moon.style.left=scrollVal*0.7+'px';
   earth.style.right=scrollVal*0.7+'px';
   bsOne.style.top=scrollVal*0.2+'px';
   bsTwo.style.top=scrollVal*0.1+'px';
   bsThreee.style.top=scrollVal*0.2+'px';
   bsFour.style.top=scrollVal*0.1+'px';
   bsFive.style.top=scrollVal*0.2+'px';
   bsSix.style.top=scrollVal*0.2+'px';
    
})