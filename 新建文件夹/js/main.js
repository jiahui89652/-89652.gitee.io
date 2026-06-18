window.onload = function(){
    // ========== 1. 轮播图功能 ==========
    let carouselImg = document.querySelector('.carousel-img');
    let imgLi = carouselImg.querySelectorAll('li');
    let dots = document.querySelectorAll('.dots li');
    let prevBtn = document.querySelector('.prev');
    let nextBtn = document.querySelector('.next');
    let index = 0;
    let timer = null;

    // 切换图片函数
    function changeImg(i){
        // 清除所有active
        for(let j=0; j<imgLi.length; j++){
            imgLi[j].classList.remove('active');
            dots[j].classList.remove('active');
        }
        imgLi[i].classList.add('active');
        dots[i].classList.add('active');
    }

    // 下一张
    function nextImg(){
        index++;
        if(index >= imgLi.length){
            index = 0;
        }
        changeImg(index);
    }

    // 上一张
    function prevImg(){
        index--;
        if(index < 0){
            index = imgLi.length - 1;
        }
        changeImg(index);
    }

    // 自动轮播 3秒切换
    timer = setInterval(nextImg, 3000);

    // 左右按钮点击
    nextBtn.onclick = nextImg;
    prevBtn.onclick = prevImg;

    // 指示点点击切换
    for(let i=0; i<dots.length; i++){
        dots[i].onclick = function(){
            index = i;
            changeImg(index);
        }
    }

    // 鼠标悬停停止轮播，离开继续
    document.querySelector('.carousel').onmouseover = function(){
        clearInterval(timer);
    }
    document.querySelector('.carousel').onmouseout = function(){
        timer = setInterval(nextImg, 3000);
    }

    // ========== 2. TAB选项卡切换 ==========
    let tabItems = document.querySelectorAll('.tab-item');
    let tabContents = document.querySelectorAll('.tab-content > div');

    for(let i=0; i<tabItems.length; i++){
        tabItems[i].onclick = function(){
            // 清除所有选中状态
            for(let j=0; j<tabItems.length; j++){
                tabItems[j].classList.remove('active');
                tabContents[j].classList.remove('show');
            }
            // 当前选中
            this.classList.add('active');
            tabContents[i].classList.add('show');
        }
    }

    // ========== 3. 在线咨询浮动窗 ==========
    let consultBtn = document.querySelector('.consult-btn');
    let consultBox = document.querySelector('.consult-box');
    let closeBtn = document.querySelector('.close-btn');

    // 点击显示咨询窗
    consultBtn.onclick = function(){
        consultBox.style.display = 'block';
    }
    // 点击关闭
    closeBtn.onclick = function(){
        consultBox.style.display = 'none';
    }
}