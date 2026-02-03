// 모달 닫기 함수 
function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

window.addEventListener('load',()=>{
    // ScrollTrigger 플러그인 
    gsap.registerPlugin(ScrollTrigger);

    //인트로(보그타이틀)
    gsap.to('.vogue_title', {left: 800, top: 800, scale: 5, opacity:0, scrollTrigger:{
        trigger:'#intro_wrap',
        start:'top 0%',
        end:'100% 0%',
        scrub: 1,
        //markers:true,
    }})
    gsap.to('.intro_des', {opacity: 0, scrollTrigger:{
        trigger:'#intro_wrap',
        start:'top 0%',
        end:'50% 0%',
        scrub: 1,
        //markers:true,
    }})

    //연혁 타임라인 인터렉션
    const historyAnimation = gsap.timeline()

    historyAnimation.to('.letter_effect', {left: 70, top: 50, scale: 3})
    .to('.fashion_week_text', {opacity:1})

    ScrollTrigger.create({  
        trigger:'#intro_wrap',
        start: "top 0%",
        end:'100% 0%',
        pin: true,
        scrub: 1,
        animation: historyAnimation,   
        //markers: true,
    })

    //연도 인터렉션
    const yearContainer=document.querySelector('.year_container')
    const yearsHeight=document.querySelector('.years')

    if (yearContainer && yearsHeight) {
        let moveYearHeight=yearsHeight.offsetHeight-yearContainer.offsetHeight

        gsap.to('.years', {y: -moveYearHeight, scrollTrigger:{
            trigger: '#history_wrap',
            start: 'top 0%',
            end: 'bottom 0%',
            scrub: 1,
            //markers: true,
        }})
    }

    //내용 인터렉션
    const historyContainer=document.querySelector('.history_des_container')
    const historyHeight=document.querySelector('.history_des')

    if (historyContainer && historyHeight) {
        let moveHistoryHeight=historyHeight.offsetHeight-historyContainer.offsetHeight

        gsap.to('.history_des', {y: -moveHistoryHeight, scrollTrigger:{
            trigger: '#history_wrap',
            start: 'top 0%',
            end: 'bottom 0%',
            pin: true,
            scrub: 1,
            //markers: true,
        }})
    }

    // 패션트렌드 가로스크롤
    const fashionBlackWrap=document.querySelector('#fashion_intro_wrap')
    const fashionWrap=document.querySelector('#fashion_contents_wrap')
    const fashionInner=document.querySelector('.fashion_contents_container')
    const fashionVideo=document.querySelector('#fashionVideo')

    //패션스크롤 타임라인
    const fashionAnimation=gsap.timeline()

    if (fashionVideo && fashionBlackWrap) {
        gsap.to(fashionVideo, {y:950, scrollTrigger:{
            trigger:fashionBlackWrap,
            start:'top 0%',
            end:'bottom 0%',
            scrub:2,
            //markers:true,
        }})
    }

    if (fashionInner && fashionWrap) {
        let fashionEndX=fashionInner.offsetWidth-fashionWrap.offsetWidth;
        //전체 가로스크롤 컨테이너에서 부모의 wrap을 빼서 endX 구한다.

        fashionAnimation.to('.fashion_category_des', {opacity:1}, 0)
            .to('.fashion_category_title', {bottom:0}, 0)
            .to('.fashion_shape_left', {left:100}, 0)
            .to('.fashion_shape_right', {right:100}, 0)
            .to(fashionInner, {left:-fashionEndX})

        ScrollTrigger.create({
            trigger: fashionWrap,
            start: "top 0%",
            end: `${fashionEndX+4000}px 0%`, //bottom으로 주게되면 스크롤이 너무 빨라져서 길이에 맞게 속도가 조정되게 준다.
            pin: true,
            scrub: 1,
            animation: fashionAnimation,
            //markers:true,
        })
    }
    
    //end: `${fashionEndX+4000}px 0%` 이렇게 하면 느려짐

    //패션트렌드
    gsap.from('.trend1', {x:500, opacity:0, stagger:0.2,  duration: 1, scrollTrigger:{
            trigger:'#fashion_trend1', 
            start: `780% 50%`,
            //markers: true, 
    }})
    gsap.from('.trend2', {x:500, opacity:0, stagger:0.2,  duration: 1, scrollTrigger:{
            trigger:'#fashion_trend2', 
            start: `880% 50%`,
            //markers: true, 
    }})

    //패션피플
    gsap.from('.fashion_people_textbox', {y:100, opacity:0, scrollTrigger:{
            trigger:'#fashion_people', 
            start: `980% 50%`,
            scrub: 1,
            //markers: true, 
    }})
    gsap.from('.fashion_people_img_under', {y:500, scrollTrigger:{
            trigger:'#fashion_people', 
            start: `990% 50%`,
            scrub: 1,
            //markers: true, 
    }})
    gsap.from('.fashion_people_img_up', {y:500, scrollTrigger:{
            trigger:'#fashion_people', 
            start: `1000% 50%`,
            scrub: 2,
            //markers: true, 
    }})

    //패션모델
    gsap.from('.fashion_model_title', {opacity:0, duration: 1, scrollTrigger:{
            trigger:'#fashion_model', 
            start: `1080% 50%`,
            scrub: 1,
            //markers: true, 
    }})
    gsap.from('.fashion_model_text', {x:800, duration: 1, scrollTrigger:{
            trigger: '#fashion_model',
            start: `1080% 50%`,
            scrub: 1,
    }})
    gsap.from('.fashion_model_img div', {x:800, stagger:0.3, duration: 2, scrollTrigger:{
            trigger: '#fashion_model', 
            start: `1120% 50%`,
            scrub: 2,
            //markers: true, 
    }})

    //패션매거진
    gsap.from('.fashion_pick_title', {y:40, opacity: 0, duration:2, scrollTrigger:{
            trigger: '#fashion_pick_wrap', 
            start: `1350% 50%`,
            scrub: 1,
            //markers: true, 
    }})
    gsap.from('.fashion_pick_text', {y:40, opacity: 0, duration:2, stagger:0.5, scrollTrigger:{
            trigger: '#fashion_pick_wrap', 
            start: `1380% 50%`,
            scrub: 2,
            //markers: true, 
    }})


    // 뷰티트렌드 가로스크롤
    const beautyBlackWrap=document.querySelector('#beauty_intro_wrap')
    const beautyWrap=document.querySelector('#beauty_contents_wrap')
    const beautyInner=document.querySelector('.beauty_contents_container')
    const beautyVideo=document.querySelector('#beautyVideo')

    const beautyAnimation=gsap.timeline()

    if (beautyVideo && beautyBlackWrap) {
        gsap.to(beautyVideo, {y:850, scrollTrigger:{
            trigger:beautyBlackWrap,
            start:'top 0%',
            end:'bottom 0%',
            scrub:2,
            //markers:true,
        }})
    }

    if (beautyInner && beautyWrap) {
        let beautyEndX=beautyInner.offsetWidth-beautyWrap.offsetWidth;
        //alert(endX)

        beautyAnimation.to('.beauty_category_des', {opacity:1}, 0)
            .to('.beauty_category_title', {bottom:0}, 0)
            .to('.beauty_shape_left', {left:100}, 0)
            .to('.beauty_shape_right', {right:100}, 0)
            .to(beautyInner, {left:-beautyEndX})

        ScrollTrigger.create({
            trigger: beautyWrap,
            start: "top 0%",
            end: `${beautyEndX+4000}px 0%`,
            pin: true,
            scrub: 1,
            animation: beautyAnimation,
            //markers:true,
        })
    }
    
     //뷰티트렌드
    gsap.from('.beauty_trend_item_00', {y:500, opacity:0, duration: 1, scrollTrigger:{
            trigger:'#beauty_trend1', 
            start: `800% 50%`,
            //markers: true,
    }})
    gsap.from('.beauty_trend_item_02', {y:-500, opacity:0, duration: 1, scrollTrigger:{
            trigger:'#beauty_trend1', 
            start: `800% 50%`,
    }})
    gsap.from('.beauty_trend_item_03', {y:500, opacity:0, duration: 1, scrollTrigger:{
            trigger:'#beauty_trend2', 
            start: `860% 50%`,
            //markers: true, 
    }})
    gsap.from('.beauty_trend_item_05', {y:-500, opacity:0, duration: 1, scrollTrigger:{
            trigger:'#beauty_trend2', 
            start: `860% 50%`,
            //markers: true, 
    }})

    //뷰티 샤넬미스트
    gsap.from('.beauty_chanel_textbox', {y:100, opacity:0, scrollTrigger:{
            trigger:'#beauty_chanel', 
            start: `990% 50%`,
            scrub: 1,
            //markers: true, 
    }})
    gsap.from('.beauty_chanel_img_under', {y:500, scrollTrigger:{
            trigger:'#beauty_chanel', 
            start: `990% 50%`,
            scrub: 1,
            //markers: true, 
    }})
    gsap.from('.beauty_chanel_img_up', {y:500, scrollTrigger:{
            trigger:'#beauty_chanel', 
            start: `1010% 50%`,
            scrub: 2,
            //markers: true, 
    }})

    //패션 아이템소개
    gsap.from('.beauty_product', {y: -1000,  duration: 2, stagger:0.5, scrollTrigger:{
            trigger:'#beauty_products', 
            start: `1140% 50%`,
            scrub: 2,
            //markers: true, 
    }})
    //뷰티매거진
    gsap.from('.beauty_pick_title', {y:40, opacity: 0, duration:2, scrollTrigger:{
            trigger: '#beauty_pick_wrap', 
            start: `1350% 50%`,
            scrub: 1,
            //markers: true, 
    }})
    gsap.from('.beauty_pick_text', {y:40, opacity: 0, duration:2, stagger:0.5, scrollTrigger:{
            trigger: '#beauty_pick_wrap', 
            start: `1380% 50%`,
            scrub: 2,
            //markers: true, 
    }})

    // 엔딩크레딧 애니메이션
    gsap.to('.ending_credit_text', {y:-2000, scrollTrigger:{
        trigger: '#ending_credit',
        start: 'top 0%',
        end: 'bottom 0%',
        pin: true,
        scrub: 1,
        // markers: true,
    }})

    //엔딩비디오 애니메이션
    gsap.to('#endingVideo', {scale:0.2, y: 230, scrollTrigger:{
        trigger: '#ending_video',
        start: 'top 0%',
        end: 'bottom 0%',
        pin: true,
        scrub: 1,
        //markers: true,
    }})

    // 푸터 로고
    gsap.from('.footer_title', {y: 200, scrollTrigger:{
        trigger: 'footer',
        start: 'top 0%',
        end: 'bottom 0%',
        pin: true,
        scrub: 1,
        //markers: true,
    }})
})
