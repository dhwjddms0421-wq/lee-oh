/* =========================
   CALENDAR
========================= */

function createCalendar() {

    const targetYear = 2026;
    const targetMonth = 9; // 10월 (0부터 시작)
    const weddingDay = 31;

    const calendar = document.getElementById("calendar");

    const firstDay = new Date(targetYear, targetMonth, 1).getDay();
    const lastDate = new Date(targetYear, targetMonth + 1, 0).getDate();

    let html = `
    <table class="calendar">
    <thead>
        <tr>
            <th>일</th>
            <th>월</th>
            <th>화</th>
            <th>수</th>
            <th>목</th>
            <th>금</th>
            <th>토</th>
        </tr>
    </thead>
    <tbody>
    `;

    let day = 1;

    for(let row=0; row<6; row++){

        html += "<tr>";

        for(let col=0; col<7; col++){

            if(row===0 && col<firstDay){

                html += "<td></td>";

            }else if(day<=lastDate){

                if(day===weddingDay){

                    html += `
                    <td>
                        <span class="wedding-day">
                            ${day}
                        </span>
                    </td>
                    `;

                }else{

                    html += `<td>${day}</td>`;
                }

                day++;

            }else{

                html += "<td></td>";
            }

        }

        html += "</tr>";
    }

    html += "</tbody></table>";

    calendar.innerHTML = html;
}

createCalendar();

/* =========================
   D-DAY
========================= */

function updateDday(){

    const target =
        new Date("2026-10-31T15:00:00");

    const now =
        new Date();

    const diff =
        target - now;

    const days =
        Math.floor(diff / (1000*60*60*24));

    const hours =
        Math.floor(
            (diff/(1000*60*60))%24
        );

    const mins =
        Math.floor(
            (diff/(1000*60))%60
        );

    const secs =
        Math.floor(
            (diff/1000)%60
        );

    document.getElementById("dday").innerHTML = `
    <div style="font-size:22px">
        ${days} : ${hours} : ${mins} : ${secs}
    </div>

    <div style="
        margin-top:10px;
        font-size:12px;
        color:#999;
    ">
        DAYS · HOURS · MIN · SEC
    </div>

    <div style="
        margin-top:20px;
        font-size:13px;
    ">
        혜성 ♥ 정은의 결혼식이
        <span style="color:#E89AA9">
            ${days}일
        </span>
        남았습니다.
    </div>
    `;
}

updateDday();

setInterval(updateDday,1000);

/* =========================
   ACCOUNT TOGGLE
========================= */

const accountBtns =
document.querySelectorAll(".account-btn");

accountBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        const content =
            btn.nextElementSibling;

        content.classList.toggle("active");

    });

});

/* =========================
   COPY ACCOUNT
========================= */

document.addEventListener("click",(e)=>{

    if(
        e.target.classList.contains("copy-btn")
    ){

        const text =
            e.target.dataset.account;

        navigator.clipboard.writeText(text);

        alert("계좌번호가 복사되었습니다.");

    }

});

/* =========================
   FADE UP
========================= */

const observer =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},

{
    threshold:0.15
}

);

document
.querySelectorAll(".section")
.forEach(section=>{

    section.classList.add("fade-up");

    observer.observe(section);

});

/* =====================
   GALLERY TOGGLE
===================== */

const galleryToggle =
document.getElementById("galleryToggle");

const galleryHidden =
document.getElementById("galleryHidden");

galleryToggle.addEventListener("click",()=>{

    galleryHidden.classList.toggle("show");

    if(galleryHidden.classList.contains("show")){

        galleryToggle.innerText =
        "사진 접기";

    }else{

        galleryToggle.innerText =
        "사진 더보기";
    }

});

/* =====================
   LIGHTBOX
===================== */

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightboxImg");

if(lightbox && lightboxImg){

    document
    .querySelectorAll(
        ".gallery-track img, .gallery-hidden img"
    )
    .forEach(img=>{

        img.addEventListener("click",()=>{

            lightbox.classList.add("show");

            lightboxImg.src = img.src;

        });

    });

    lightbox.addEventListener("click",()=>{

        lightbox.classList.remove("show");

    });

}

/* =====================
   GALLERY SLIDE
===================== */

const track =
document.querySelector(".gallery-track");

const slides =
document.querySelectorAll(".gallery-track img");

const counter =
document.getElementById("galleryCounter");

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

let current = 0;

function updateCounter(){

    counter.innerText =
    `${String(current+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
}

updateCounter();

nextBtn.addEventListener("click",()=>{

    if(current < slides.length-1){

        current++;

        slides[current].scrollIntoView({
            behavior:"smooth",
            inline:"center"
        });

        updateCounter();
    }

});

prevBtn.addEventListener("click",()=>{

    if(current > 0){

        current--;

        slides[current].scrollIntoView({
            behavior:"smooth",
            inline:"center"
        });

        updateCounter();
    }

});

/* =====================
   TRAFFIC TOGGLE
===================== */

const trafficBtn =
document.querySelector(".traffic-btn");

const trafficContent =
document.querySelector(".traffic-content");

if(trafficBtn){

    trafficBtn.addEventListener("click",()=>{

        trafficContent.classList.toggle("active");

        if(
            trafficContent.classList.contains("active")
        ){

            trafficBtn.innerText =
            "교통정보 접기";

        }else{

            trafficBtn.innerText =
            "교통정보 펼쳐보기";

        }

    });

}