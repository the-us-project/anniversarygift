// ==========================================
// THE US PROJECT — MAIN JAVASCRIPT
// ==========================================

const startButton = document.getElementById("startButton");
const reveal = document.getElementById("reveal");
const continueButton = document.getElementById("continueButton");

const verification = document.getElementById("verification");
const verifyButton = document.getElementById("verifyButton");
const testerName = document.getElementById("testerName");
const verificationMessage = document.getElementById("verificationMessage");

const assignedProject = document.getElementById("assignedProject");
const openProjectButton = document.getElementById("openProjectButton");

const projectContents = document.getElementById("projectContents");
const letterDisplay = document.getElementById("letterDisplay");
const letterTitle = document.getElementById("letterTitle");
const letterNumber = document.getElementById("letterNumber");
const letterBody = document.getElementById("letterBody");
const backToArchive = document.getElementById("backToArchive");


// ==========================================
// THE FOUR LETTERS
// ==========================================

const letters = [

  {
    title: "The Beginning",
    content: `"Gosh, you look like someone who's going to break my heart into a million pieces."

That was the very first thought that came to mind when I saw your profile on Bumble. Despite that, I swiped right anyway.

Who would've thought that something I initially thought would be temporary would eventually become one of the most important parts of my life?

And now, here we are. One whole year of us.

It's funny how something as simple as a swipe could lead me here. To you. To all the conversations, the laughter, the little big ass arguments, the random moments, and everything in between that slowly became our own little world.

I never would've guessed that the person behind that Bumble profile would become someone I'd want to tell everything to, someone I'd look for in the middle of an ordinary day, and someone whose presence would eventually feel like home.

And somehow, ours became one of my favorite things to look back on. Not because every moment was perfect, but because every little piece of it brought us here.

I wish I could go back and tell the girl who swiped right that she had absolutely no idea what she was getting herself into. That the person she was about to meet would become someone she'd make memories with, write about, miss, get annoyed with, laugh with, and love in ways she hadn't quite imagined yet.

But maybe that's the beauty of beginnings. You don't really know what they're going to turn into.

I sometimes wonder if you look back at the beginning of us the way I do, and if, even just a little, you feel the same warmth I do whenever you think about it. Or if you sometimes regret letting me into your life, lol.

Regardless, I'm really glad I swiped right.`
  },

  {
    title: "Little Big Things",
    content: `I don't think you realize how much of my love for you is made up of the little things.

I wonder if you ever notice the things I notice about you. Probably not, but that's okay. I think I've quietly collected enough little things about you to fill these pages.

Your dad jokes, for one. I know you think you're so funny, and honestly, most of the time, I can already predict the punchline before you even get to it. But I don't think you realize that the jokes themselves aren't even what I find funny. It's that little snort you let out when you genuinely crack yourself up. That cute, piggy laugh of yours that follows, like you're your own biggest fan. I find it ridiculously adorable, and I hope you never stop laughing at your own jokes, no matter how predictable they get.

Or the way your hands always seem to find their way to me. I don't know if you're even aware of it, but I notice. Whether you're busy playing your games, just sitting beside me, or already fast asleep, somehow, a hand always ends up on me. And when you're asleep, you somehow manage to find me, pull me closer, and wrap your arms around me. I don't think you realize how much I love that.

And the food! I know you wait for me to ask whether what I made tastes good before you start showering me with your very convincing, totally believable "compliments". LOL. I know there are dishes I've made that aren't exactly my best work, but you finish them anyway. And there are times when you're already genuinely full but still manage to take seconds, or even finish the whole thing, simply because you actually enjoy it. I don't think you understand how much those little moments mean to me.

I love those little finger twirls you do on my thigh, especially during our intimate moments. How your touches sometimes move a little further, and how even the smallest gestures from you can make me feel wanted and special. It's funny how something so simple can stay with me long after the moment has passed.

The way you tuck my hair behind my ear. The forehead kisses, especially because you know how much comfort I find in them. And those hugs of yours that sometimes feel like you're trying to suffocate me, but somehow, I wouldn't have them any other way.

I don't know if you realize how much I pay attention to these things. They're probably just ordinary gestures to you, things you do without thinking twice. But to me, they're little reminders of how loved I feel in the most unexpected moments.

And I want you to know that I'm not telling you all of this so you'll start noticing them yourself or deliberately do them more often. I don't want you to feel like you have to remember a list of things to keep doing. I just wanted you to know that I've noticed. That even when you aren't trying, even when you're just being yourself, there are so many little things about you that I find myself falling in love with.

So, keep being you. I'll keep noticing.`
  },

  {
    title: "About You",
    content: `I feel like I've already told you so many times how much I love you, and somehow, I still don't think I've said enough. I've already filled pages with the little things I notice, the things you do without realizing, and the moments I keep tucked away in my head. But I don't think I've really talked about you. Not just what you do, but who you are.

I adore how stubborn you are. And I mean that in the most frustratingly affectionate way possible. No matter how many times life knocks you down, you somehow find a way to get back up. You refuse to stay down, and I think a part of that comes from your ridiculously high opinion of yourself. LOL. You're almost narcissistic enough to refuse to let yourself fail, and honestly, I love that about you. You won't let circumstances, or other people's opinions, have the final say in who you are. You'd rather prove yourself wrong a hundred times than let someone else convince you that they were right about you being a failure. I hope you never lose that fight in you.

I love how you approach your problems. You don't just sit around waiting for things to work themselves out. You think, you analyze, and you come up with solutions. Sometimes one isn't even enough because you already have another plan waiting in case the first one doesn't work. I admire how your mind works, how you try to make sense of things even when they're difficult, and how you always seem to find another way forward.

I adore your passion, too. Especially when it's something you genuinely care about. There's something about seeing you completely invested in something, giving it your attention and putting your mind into it. I love seeing that side of you. I hope you always have something that makes you feel that kind of excitement and drive.

And then there's how seemingly heartless you can be. LOL. Sometimes I think you have a talent for making it seem like absolutely nothing gets to you. But I know there's more to you than that. You might not always be the most expressive person, and you might not always have the words to show it, but if someone looks closely enough, they'll find just how much you actually care. You're not as heartless as you sometimes make yourself out to be, and I think that's one of the things I love discovering about you.

I also love how you try to show me that you love me, even when you don't necessarily say it. I notice the effort. I notice the little ways you try, even when they're not particularly obvious or when you probably think they don't mean much. I know expressing things isn't always easy for you, but I hope you know that I see it. I don't need you to have the perfect words every time. Sometimes, the things you do tell me enough.

But perhaps one of the parts of you I treasure most is the vulnerability you allow me to see. Especially on the days when you're genuinely down, when things aren't going your way, and when you don't have to pretend that everything is fine. I love that you let me be there for you. That you allow me to comfort you, even when you're used to figuring things out on your own. I hope you never feel like you have to be strong around me all the time. You don't always have to have a solution, a backup plan, or an answer. You can just be. I'll gladly sit with you through the moments when you don't know what to do, too.

And there's something about the way you look at me when we're intimate. How your eyes find mine and stay there, as if, for those moments, nothing else really matters. It's a kind of closeness that's difficult to explain. There's something incredibly intimate about being able to look at someone so closely, to feel that connection without having to say anything. I hope you know how much I love those moments, and how much I love being able to share that kind of closeness with you.

And lastly, your face. Your entire face, actually. I don't think I'll ever get tired of looking at it, especially when you're asleep. I love tracing your features with my fingers, taking my time with every little detail, probably while you're completely unaware of it. There's something so peaceful about seeing you like that, with all your usual expressions and stubbornness temporarily put to rest. I could spend so much time just looking at you.

I guess what I'm trying to say is that I don't just love the version of you that you show everyone. I love the stubborn, logical, passionate, occasionally heartless, secretly soft, and sometimes vulnerable person that you are.

I don't expect you to be any different from who you are. I just hope you never forget that there's someone who sees all these parts of you, even the ones you don't particularly think are worth noticing, and loves them anyway.

And if I haven't said it enough, I'm really, really proud of the person you are.`
  },

  {
    title: "Unsent: Words from Me",
    content: `I know we've yelled about breaking up multiple times. So much so that I sometimes think you've already fantasized about what life would look like without me on more occasions than I care to think about. I get it, trust me, I do. But despite all of that, I can't help but picture a future with you still in it. Regardless of the arguments, the disagreements, and all the times we've almost convinced ourselves that maybe we're better off apart, some part of me still sees you in the years ahead.

I've never really been the kind of person who saw herself getting married, let alone having a family of her own. It was never something I actively pictured for myself. But the day we found out we were pregnant was the most exciting day of my life. I mean, I get to have this with you. I get to build a family with someone I love.

Although we lost our little angel sooner than we expected, the thought of building a family with you is still engraved in my mind and in my heart. I know a future with you isn't guaranteed. Even the next few days with you aren't something I can take for granted. Still, I hold on to that thought like it fuels my being.

Spending life with you has taught me a lot of aggressive lessons that I'm still fucking grateful I went through. I've learned what love is because I got to love you. Cheesy, I know, but it's true.

I know I'm annoyingly stubborn, with my overthinking, my doubts, my trust issues, and every other annoying thing about me. Believe it or not, you've helped me learn to accept help, even if it's just little by little. You've made me learn to trust you, also little by little. I know it doesn't always seem that way because I question even a minute you don't respond. But deep inside, I know you're at home, doing your thing, and staying loyal to me. I just like getting answers and getting your attention. Sorry about that, lol.

I crave assurances and reassurances from you because I've come to treat you as my safe space. I suppose that's what happens when someone becomes a person you feel comfortable being vulnerable with. Sometimes I just need to hear things, even if you've already said them a hundred times.

I'm grateful that you put up with me. I'm grateful that you entertain my questions and patiently deal with my overthinking, even when I repeat myself and ask about things we've already talked about. I know it isn't always easy, and I don't want you to think I take that patience for granted.

I promise to love you, to remain faithful to you, and to give the best of myself to what we have. I promise to make the most of the time we get to spend together, to choose you in the ordinary days, and to keep showing up for us, even when things aren't particularly easy.

I hope that regardless of our fights, you'll remember that I'm here. Not because I expect us to never disagree or because I think love should always be easy, but because I want you to know that one difficult day doesn't automatically erase all the good days we've had or the ones we could still have.

And I still hope that our baby comes back, just like you promised. I don't know what the future holds for us, but I haven't let go of that little picture in my head. The thought of having a family with you is still something my heart quietly looks forward to.

I hope you don't read this and think, "Damn, I must be so great to have someone love me like this." Don't get me wrong, you are, but don't let it get to your head. LOL.

I'm genuinely this kind of person when I decide to love someone. I'm sure I'm not the first girl to express love this way, and I'm certainly not the only person who has ever loved you deeply. I'm not trying to convince you that nobody could ever love you the way I do, or that my love is somehow greater than anyone else's. I just hope you recognize mine for what it is. The little things that make it mine, the way I understand you, the way I try to love you, and all the parts of myself that I've willingly shared with you. I hope you never mistake the way I love you for something ordinary, even if I know I'm not the only person capable of loving you.

And I know that someday, things could turn out differently from what I hope. If a day ever comes when you decide that I'm no longer worth the trouble, that the effort it takes to make things work has become too much, or that a future with me is no longer something you see clearly ahead, I hope you understand that I will try my best to understand your reasons. Yes, I'll be in so much fucking pain, but I won't pretend that loving someone means I get to decide what they should choose for themselves. I would probably need a lot of time to make peace with it, but I would want you to be happy, too.

But that's not the ending I'm hoping for.

I'd much rather have us look back at this letter years from now, laugh at how dramatic we were, and realize that we made it through the things we once thought we wouldn't. I'd rather have you beside me when we talk about the family we eventually built, the places we've been, the things we've accomplished, and all the ordinary days that somehow turned into a lifetime.

I don't know if we'll get everything we've imagined, but I hope we get the chance to find out together.

And if there's one thing I want you to take away from all these pages, it's that I don't just love the idea of having a future with you. I love having you in my present, too. And for as long as we both want this, I'd like to keep making a life with you, one day at a time.

I love you, By. More than I probably know how to put into words, apparently. ♡`
  }

];


// ==========================================
// STEP 1 — BEGIN TESTING
// ==========================================

startButton.addEventListener("click", () => {
  startButton.classList.add("hidden");
  reveal.classList.remove("hidden");
});


// ==========================================
// STEP 2 — CONTINUE ANYWAY
// ==========================================

continueButton.addEventListener("click", () => {
  verification.classList.remove("hidden");
  reveal.classList.add("hidden");
});


// ==========================================
// STEP 3 — IDENTITY VERIFICATION
// ==========================================

let identityVerified = false;

verifyButton.addEventListener("click", () => {
  const name = testerName.value.trim();

  if (!name) {
    verificationMessage.textContent =
      "ERROR: Please enter your full name.";
    return;
  }

  if (!identityVerified) {
    identityVerified = true;

    verificationMessage.textContent =
      `IDENTITY CONFIRMED. Welcome, ${name}. ♡`;

    verifyButton.textContent = "Proceed →";
  } else {
    verification.classList.add("hidden");
    assignedProject.classList.remove("hidden");

    assignedProject.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});


// ==========================================
// STEP 4 — OPEN ASSIGNED PROJECT
// ==========================================

openProjectButton.addEventListener("click", () => {
  projectContents.classList.remove("hidden");
  openProjectButton.classList.add("hidden");

  projectContents.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});


// ==========================================
// STEP 5 — OPEN INDIVIDUAL LETTERS
// ==========================================

document.querySelectorAll(".letter-button").forEach(button => {

  button.addEventListener("click", () => {

    const index = Number(button.dataset.letter);
    const letter = letters[index];

    if (!letter) return;

    letterNumber.textContent = `FILE 00${index + 1}`;
    letterTitle.textContent = letter.title;

    // Preserve paragraph spacing
    letterBody.textContent = letter.content;

    document.querySelector(".letter-list").classList.add("hidden");
    letterDisplay.classList.remove("hidden");

    letterDisplay.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});


// ==========================================
// STEP 6 — BACK TO ARCHIVE
// ==========================================

backToArchive.addEventListener("click", () => {

  letterDisplay.classList.add("hidden");
  document.querySelector(".letter-list").classList.remove("hidden");

  document.querySelector(".letter-list").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});


// ==========================================
// STEP 7 — PHOTO GALLERY (PINTEREST + MODAL)
// ==========================================

const photos = [
  {
    src: "https://i.postimg.cc/BZzqtVTz/13d0fcb8-649b-43bc-af03-8e1045478ed5.jpg",
    date: "MEMORY 01",
    title: "Licensed to Miss - 02/21",
    caption: "So grateful you helped me cross this off my bucket list. Slightly less grateful that I proved, beyond a shadow of a doubt, I would not survive an apocalypse."
  },
  {
    src: "https://i.postimg.cc/D0RFDSfb/1887e0f0-4de0-4a4c-8c6b-a4b8fc5a7909.jpg",
    date: "MEMORY 02",
    title: "Sandwich Cake - 03/01",
    caption: "Kept the bread so we'd never forget where you started. Added the cake because you deserve so much better now."
  },
  {
    src: "https://i.postimg.cc/dQfqDxRF/2e7717e1-4cc4-4732-9a52-d72baa0e60ff.jpg",
    date: "MEMORY 03",
    title: "One of my favorites - 12/08",
    caption: "Our very first photo together as a couple—and honestly, nothing sums us up better than me grinning like an idiot while you keep your signature 'I'm too cool for this' face in every single frame."
  },
  {
    src: "https://i.postimg.cc/y6GVWbm5/3bd9e029-d985-457f-9108-3a74502c69b7.jpg",
    date: "MEMORY 04",
    title: "Clingy 2.0 - 12/18",
    caption: "HAHAHAHAHHA BUANG. The clingiest we've been since."
  },
  {
    src: "https://i.postimg.cc/MHgx4nZt/51bda729-f699-4fee-9088-3ce6c47dc00a.jpg",
    date: "MEMORY 05",
    title: "Nubecito - 02/05",
    caption: "You gave me my birthday gift, and somehow it turned into our very first little family. I'm still not sure who's more obsessed with our Shih Tzu—you or me."
  },
  {
    src: "https://i.postimg.cc/Y2PpjsNc/8319ba88-84ff-46f0-a43d-4ad99da61d4b.jpg",
    date: "MEMORY 06",
    title: "Nonchalant Level 10,000 - 12/16",
    caption: "Me: giving it everything. You: nonchalant level 10,000. Our dynamic in black and white—and somehow I wouldn't trade your unbothered face for anything."
  },
  {
    src: "https://i.postimg.cc/cCPZjv1Q/866b814a-711a-489a-a1c8-3c7744e90143.jpg",
    date: "MEMORY 07",
    title: "Inked In - 10/06",
    caption: "Well, it's official—you're literally stuck with me now. No take-backs, no refunds, just permanent ink proving you agreed to this. Sun and moon, permanent now. Different halves, same sky—and somehow, I still can't believe I get to share a piece of forever with you."
  },
  {
    src: "https://i.postimg.cc/SQPyjvLq/88630562-8623-4f20-9b1c-cca7b2e5c608.jpg",
    date: "MEMORY 08",
    title: "View & You - 12/14",
    caption: "Good coffee, a great view, and my favorite company. Just one of those slow, easy afternoons I always want to keep tucked away in my head."
  },
  {
    src: "https://i.postimg.cc/7hjDc5P3/ae5b8063-7731-4705-a5ec-7367bc2bd0d9.jpg",
    date: "MEMORY 09",
    title: "Birthday Bash - 03/01",
    caption: "Your birthday is March 30, so obviously I ambushed you on March 1. You told me it was the first time anyone ever surprised you with banners and streamers—and honestly, watching you get caught off guard was my favorite part."
  },
  {
    src: "https://i.postimg.cc/zDQJ3cwq/ece27669-a9bb-4665-877d-d97541fa858e.jpg",
    date: "MEMORY 10",
    title: "The Art & The Muse - 05/03",
    caption: "Proof that even when I'm bored, you're still the only thing on my mind—and the only subject I want to sketch."
  },
  {
    src: "https://i.postimg.cc/v8KQDNrk/ed507fbc-a807-4252-9d14-be421ea05279.jpg",
    date: "MEMORY 11",
    title: "The Corner Box - 12/26",
    caption: "Our very first LDR moment—separate screens, different rooms, and somehow still my favorite kind of quiet company. Even from a distance, you still felt like home."
  },
  {
    src: "https://i.postimg.cc/wMnHP1xD/f855c9a4-20c5-4355-a187-ff9588924071.jpg",
    date: "MEMORY 12",
    title: "Our First Drive - 08/18",
    caption: "First long road trip in the books. Just us, the open road, and a random roadside selfie strip I still love looking back on. You make even the longest drives feel easy."
  }
];


// ==========================================
// PHOTO GALLERY + INSTAGRAM-STYLE MODAL
// ==========================================

const openGalleryButton = document.getElementById("openGalleryButton");
const galleryDisplay = document.getElementById("galleryDisplay");
const backFromGallery = document.getElementById("backFromGallery");
const masonryGrid = document.getElementById("masonryGrid");

const photoModal = document.getElementById("photoModal");
const modalImg = document.getElementById("modalImg");
const modalMeta = document.getElementById("modalMeta");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");
const closeModal = document.getElementById("closeModal");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentPhotoIndex = 0;


// BUILD PHOTO GALLERY
function renderGallery() {
  masonryGrid.innerHTML = "";

  photos.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";

    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.title}" loading="lazy">

      <div class="photo-overlay">
        <span class="photo-date">${photo.date}</span>
        <h3>${photo.title}</h3>
        <p>${photo.caption}</p>
        <span class="photo-hint">CLICK TO OPEN ↗</span>
      </div>
    `;

    card.addEventListener("click", () => openModal(index));
    masonryGrid.appendChild(card);
  });
}


// OPEN GALLERY
openGalleryButton.addEventListener("click", () => {
  document.querySelector(".letter-list").classList.add("hidden");
  galleryDisplay.classList.remove("hidden");

  renderGallery();

  galleryDisplay.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});


// RETURN TO ARCHIVE
backFromGallery.addEventListener("click", () => {
  galleryDisplay.classList.add("hidden");
  document.querySelector(".letter-list").classList.remove("hidden");

  document.querySelector(".letter-list").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});


// OPEN PHOTO MODAL
function openModal(index) {
  currentPhotoIndex = index;
  updateModalContent();

  photoModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}


// UPDATE MODAL CONTENT
function updateModalContent() {
  const photo = photos[currentPhotoIndex];

  modalImg.src = photo.src;
  modalImg.alt = photo.title;
  modalMeta.textContent = `PHOTO 00${currentPhotoIndex + 1} · ${photo.date}`;
  modalTitle.textContent = photo.title;
  modalCaption.textContent = photo.caption;
}


// CLOSE PHOTO MODAL
function closeModalView() {
  photoModal.classList.add("hidden");
  document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeModalView);

photoModal.querySelector(".modal-backdrop").addEventListener("click", closeModalView);


// PREVIOUS PHOTO
prevPhoto.addEventListener("click", () => {
  currentPhotoIndex =
    (currentPhotoIndex - 1 + photos.length) % photos.length;

  updateModalContent();
});


// NEXT PHOTO
nextPhoto.addEventListener("click", () => {
  currentPhotoIndex =
    (currentPhotoIndex + 1) % photos.length;

  updateModalContent();
});


// KEYBOARD CONTROLS
document.addEventListener("keydown", (event) => {
  if (photoModal.classList.contains("hidden")) return;

  if (event.key === "Escape") {
    closeModalView();
  }

  if (event.key === "ArrowLeft") {
    prevPhoto.click();
  }

  if (event.key === "ArrowRight") {
    nextPhoto.click();
  }
});

// ==========================================
// SOUNDTRACK SECTION
// ==========================================

const openSoundtrackButton = document.getElementById("openSoundtrackButton");
const soundtrackDisplay = document.getElementById("soundtrackDisplay");
const backFromSoundtrack = document.getElementById("backFromSoundtrack");


// OPEN SOUNDTRACK
openSoundtrackButton.addEventListener("click", () => {
  document.querySelector(".letter-list").classList.add("hidden");
  soundtrackDisplay.classList.remove("hidden");

  soundtrackDisplay.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});


// RETURN TO ARCHIVE
backFromSoundtrack.addEventListener("click", () => {
  soundtrackDisplay.classList.add("hidden");
  document.querySelector(".letter-list").classList.remove("hidden");

  document.querySelector(".letter-list").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

