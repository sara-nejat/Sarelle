//mood
const btn1 = document.querySelector('#btn1')
const dark = document.querySelector('#dark')
const sun = document.querySelector('#sun')
const proplem = document.querySelector('#p1')
const span = document.querySelector('#span')
const dayere = document.querySelectorAll("#dayere a svg , span , #btn1 svg")
const search = document.querySelector('#site-search')
const tw = document.querySelectorAll('#tw div h3')
let flag1 = 0
btn1.addEventListener('click', () => {
    if (flag1 == 0) {
        document.body.classList.add('dark')
        proplem.classList.remove('text-[#720303]', 'border', 'border-[#720303]')
        proplem.classList.add('text-white', 'border-[#ff0000ce]', 'border-2')
        dark.classList.add('hidden')
        sun.classList.remove('hidden')

        tw.forEach(t => {
            t.classList.remove('text-[#710606]')
            t.classList.add('text-white')
        });
        dayere.forEach(theme => {
            theme.classList.remove('bg-[#ece7e754]',
                'border',
                'rounded-full',
                'border-[#cac9c9d7]'
            )
        });

        span.classList.replace('text-[#6b0404]', 'text-[#ff0000]')

        search.classList.remove('focus:ring-[#490707ce]')
        search.classList.add('focus:ring-[#ff0000ce]')
        search.classList.add('focus:text-[#490707ce]')


        localStorage.setItem("theme", "dark")

        flag1 = 1
    } else {
        document.body.classList.remove('dark')
        proplem.classList.add('text-[#720303]', 'border', 'border-[#720303]')
        proplem.classList.remove('text-white', 'border-[#ff0000ce]', 'border-2')
        dark.classList.remove('hidden')
        sun.classList.add('hidden')
        tw.forEach(t => {
            t.classList.add('text-[#710606]')
            t.classList.remove('text-white')
        });
        dayere.forEach(theme => {
            theme.classList.add('bg-[#ece7e754]',
                'border',
                'rounded-full',
                'border-[#cac9c9d7]'
            )
        });
        span.classList.replace('text-[#ff0000]', 'text-[#6b0404]')
        search.classList.add('focus:ring-[#490707ce]')
        search.classList.remove('focus:ring-[#ff0000ce]')
        search.classList.remove('focus:text-[#490707ce]')

        localStorage.setItem("theme", "night")

        flag1 = 0
    }
})
//onloal
const res = localStorage.getItem("theme")
if (res == "dark") {
    document.body.classList.add('dark')
    proplem.classList.remove('text-[#720303]', 'border', 'border-[#720303]')
    proplem.classList.add('text-white', 'border-[#ff0000ce]', 'border-2')
    dark.classList.add('hidden')

    sun.classList.remove('hidden')
    tw.forEach(t => {
        t.classList.remove('text-[#710606]')
        t.classList.add('text-white')
    });
    dayere.forEach(theme => {
        theme.classList.remove('bg-[#ece7e754]',
            'border',
            'rounded-full',
            'border-[#cac9c9d7]'
        )
    });

    span.classList.replace('text-[#6b0404]', 'text-[#ff0000]')
    search.classList.remove('focus:ring-[#490707ce]')
    search.classList.add('focus:ring-[#ff0000ce]')
    search.classList.add('focus:text-[#490707ce]')
    localStorage.setItem("theme", "dark")

    flag1 = 1
}


///menu
const btn = document.querySelector('#btn2')
const menu = document.querySelector('#menu0')
let flag2 = 0

btn.addEventListener('click', () => {
    if (flag2 == 0) {
        menu.classList.remove('hidden')
        menu.classList.add('flex')
        flag2 = 1
    } else {
        menu.classList.add('hidden')
        menu.classList.remove('flex')
        flag2 = 0
    }
})


///fixe-up

const fixeUp = document.querySelector('#fixe-up')
const dev = document.querySelector('#dev')
const btnDev = document.querySelector('#btn-dev')


document.addEventListener('scroll', () => {
    if (document.documentElement.scrollTop > 280) {
        fixeUp.classList.remove("hidden")
        fixeUp.classList.add('flex')
    }
    else {
        fixeUp.classList.add('hidden')
        fixeUp.classList.remove('flex')

    }


})


document.addEventListener('scroll', () => {
    if (document.documentElement.scrollTop > 160) {
        dev.classList.remove('-right-300')
        dev.classList.add('right-4')
    }
})


btnDev.addEventListener('click', () => {
    dev.classList.add('hidden')
}
)


////scrol

const img = document.querySelectorAll(".swiper img")
const swiper = new Swiper('.swiper', {
    slidesPerView: 2.2,
    spaceBetween: 12,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: {
            slidesPerView: 3.2,
            spaceBetween: 16,
        },
        1024: {
            slidesPerView: 4.5,
            spaceBetween: 20,
        },
    },
});


img.forEach(at => {
    at.setAttribute(
        'loading', 'lazy'
    )
});

let value = ['دامن', 'لباس های تخفیف خورده', 'پیراهن های شیک', 'پرفروش ترین لباس ها', 'بلوز های مجلسی و بیرونی', 'انواع بادی های شیک', 'لگ تو کرکی و ساده', 'شورتک مجلسی', 'کلاه کلاسیک', 'ست خونگی', 'جوراب مجلسی', 'دستکش مجلسی']

img.forEach((at2, s) => {
    at2.setAttribute(
        "alt",
        value[s]
    )
});

////scroll2

const offerSwiper = new Swiper('.offer-swiper', {
    slidesPerView: 'auto',
    slidesPerGroup: 1,
    spaceBetween: 12,
    observer: true,
    observeParents: true,
    pagination: {
        el: '.offer-pagination',
        clickable: true,
    },
    breakpoints: {
        1024: { spaceBetween: 14 },
        1280: { spaceBetween: 16 },
    },
});




const tw1 = document.querySelectorAll('#tw1 a svg')
tw1.forEach(t1 => {
    t1.classList.add('text-black')
});

