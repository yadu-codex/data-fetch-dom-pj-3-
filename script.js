var arr = [
  {
    "fullName": "Sundar Pichai",
    "profession": "CEO of Alphabet Inc. & Google",
    "details": "Indian-American business executive who played a key role in Google Chrome and now leads Alphabet.",
    "imageLink": "https://i.pinimg.com/736x/b6/fd/22/b6fd228ba4e85088d91b91c7c7797a17.jpg"
  },
  {
    "fullName": "Linus Torvalds",
    "profession": "Software Engineer, Creator of Linux Kernel",
    "details": "Finnish-American engineer who created the Linux kernel in 1991, revolutionizing open-source computing.",
    "imageLink": "https://i.pinimg.com/736x/4d/dc/d9/4ddcd970dc3350564f663cffc388b34d.jpg"
  },
  {
    "fullName": "Bill Gates",
    "profession": "Co-founder of Microsoft",
    "details": "American business magnate and philanthropist who co-founded Microsoft, shaping the personal computing industry.",
    "imageLink": "https://i.pinimg.com/1200x/d2/3c/a8/d23ca8a0be18f83c0431d22416fde49d.jpg"
  },
  {
    "fullName": "Steve Jobs",
    "profession": "Co-founder of Apple Inc.",
    "details": "Visionary entrepreneur who co-founded Apple, revolutionizing consumer electronics with the iPhone and Mac.",
    "imageLink": "https://i.pinimg.com/736x/22/d0/c2/22d0c2f9b71720f7d485040c7a51845b.jpg"
  },
  {
    "fullName": "Mark Zuckerberg",
    "profession": "Co-founder & CEO of Meta (Facebook)",
    "details": "American technology entrepreneur who created Facebook, transforming social networking and expanding into the metaverse.",
    "imageLink": "https://i.pinimg.com/736x/7e/7d/bb/7e7dbb12b2ddffb2f46a2867537db6db.jpg"
  }
]

var main = document.querySelector("main")

let sum = ''


arr.forEach(function(val) {
    sum +=  ` <div class="card">
            <div id="pic">
                <img src=${val.imageLink} id="pj">
            </div>
            <h2>${val.fullName}</h2>
            <h3>${val.profession}</h3>
            <p>${val.details}</p>
        </div>`
});


main.innerHTML = sum ;
