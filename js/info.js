(function () {
  const INFO_TOPICS = {
    "age-1-2": {
      kicker: "Age Guide · 1–2 Years",
      title: "First Words & Senses",
      image: "./images/shop toys 1.webp",
      summary:
        "Between ages 1 and 2, toddlers learn by touching, stacking, listening, and copying simple sounds and actions around them.",
      points: [
        "Focus on large, soft, or chunky pieces that are safe for tiny hands.",
        "Name colors, body parts, and everyday objects during playtime.",
        "Short read-aloud stories with rhymes help build early listening skills.",
      ],
      tipLabel: "Try This Activity",
      tip: "Place three soft household items (like a wooden spoon, a soft sock, and a plastic cup) in a basket and take turns naming how each one feels.",
    },
    "age-2-4": {
      kicker: "Age Guide · 2–4 Years",
      title: "Colors, Shapes & Play",
      image: "./images/img2.webp",
      summary:
        "Preschoolers love sorting, pretending, and asking lots of questions as their imagination and speech grow quickly.",
      points: [
        "Sort blocks or socks by color, size, or simple shape groups.",
        "Encourage pretend games like cooking, visiting a vet, or building a town.",
        "Clapping songs and movement games strengthen balance and rhythm.",
      ],
      tipLabel: "Try This Activity",
      tip: "Go on a mini color hunt around one room—find one red, one blue, and one yellow object in under two minutes!",
    },
    "age-5-7": {
      kicker: "Age Guide · 5–7 Years",
      title: "Reading & Curiosity",
      image: "./images/5 7 yeRS.webp",
      summary:
        "Early readers begin connecting letters to stories, counting with confidence, and exploring simple cause-and-effect ideas.",
      points: [
        "Read together daily and pause to guess what might happen next.",
        "Draw simple maps of the bedroom, yard, or favorite storybook world.",
        "Practice kindness, patience, and turn-taking with board games.",
      ],
      tipLabel: "Try This Activity",
      tip: "Pick three random toys and invent a short three-sentence story starring all three characters together.",
    },
    "age-7-9": {
      kicker: "Age Guide · 7–9 Years",
      title: "Science & Teamwork",
      image: "./images/7 years.webp",
      summary:
        "Kids ages 7 to 9 enjoy discovering how nature works, solving tricky puzzles, and building bigger projects with friends or family.",
      points: [
        "Observe weather, clouds, or garden insects and sketch what you see.",
        "Try hands-on building challenges using blocks, paper, or recycled boxes.",
        "Talk through mistakes as helpful clues instead of reasons to quit.",
      ],
      tipLabel: "Try This Activity",
      tip: "Challenge everyone to build the tallest tower using only 10 sheets of folded paper and no tape!",
    },
    "age-10-plus": {
      kicker: "Age Guide · 10+ Years",
      title: "Projects & Big Ideas",
      image: "./images/10 years.webp",
      summary:
        "Older kids are ready to follow multi-step hobbies, investigate science questions, and organize their own creative projects.",
      points: [
        "Keep a curiosity notebook for sketches, book notes, and questions.",
        "Explore cooking basics, coding logic games, or nature photography.",
        "Practice planning tasks step-by-step and helping younger siblings learn.",
      ],
      tipLabel: "Try This Activity",
      tip: "Start a mini comic strip: design one friendly character and sketch a 4-panel adventure about solving a mystery.",
    },
    "idea-stacking": {
      kicker: "Play Idea · Motor Skills",
      title: "Color & Ring Stacking",
      image: "./images/toy.webp",
      summary:
        "Stacking rings by size teaches children how things compare—bigger vs. smaller, first vs. last—while strengthening fingers and wrists.",
      points: [
        "Start by letting toddlers stack in any order so they feel confident.",
        "Count each ring aloud together as it slides onto the peg.",
        "Later, try sorting rings from biggest to smallest and smallest to biggest.",
      ],
      tipLabel: "Fun Challenge",
      tip: "Can you line up the rings from widest to narrowest on the floor before stacking them back up?",
    },
    "idea-panda": {
      kicker: "Fun Fact · Animal Science",
      title: "Giant Panda Facts",
      image: "./images/panda.webp",
      summary:
        "Giant pandas live in misty bamboo forests in China. Even though they belong to the bear family, almost all of their food is bamboo!",
      points: [
        "An adult giant panda can spend up to 12 hours a day eating bamboo.",
        "Their extra wrist bone works like a thumb to grip bamboo stems tightly.",
        "Baby pandas are tiny when born—smaller than a stick of butter!",
      ],
      tipLabel: "Try This Activity",
      tip: "Pretend to be a panda! Sit safely on the floor and see how carefully you can pick up paper straws using only your thumb and pointer finger.",
    },
    "idea-dragon": {
      kicker: "Fun Fact · Storytelling",
      title: "Myth & Story Dragons",
      image: "./images/dinsor.webp",
      summary:
        "Dragons appear in legends all around the world! In different cultures, storytellers pictured them as wise helpers, rain bringers, or friendly guardians.",
      points: [
        "In many East Asian stories, dragons symbolize wisdom, water, and good luck.",
        "European folktales often portray dragons protecting ancient caves or castles.",
        "Making up your own kind dragon character helps kids practice empathy and creativity.",
      ],
      tipLabel: "Story Starter",
      tip: "Imagine a dragon who hates breathing fire and instead blows giant soap bubbles. What adventure does it go on?",
    },
    "idea-unicorn": {
      kicker: "Play Idea · Creative Play",
      title: "Imagination & Rainbows",
      image: "./images/horse.webp",
      summary:
        "Pretend play with gentle magical creatures encourages children to explore feelings, invent colorful worlds, and build rich storytelling vocabulary.",
      points: [
        "Real rainbows happen when sunlight bends and reflects inside raindrops.",
        "Rainbows show seven main colors: red, orange, yellow, green, blue, indigo, and violet.",
        "Role-playing kind stories helps kids practice talking about how characters feel.",
      ],
      tipLabel: "Try This Activity",
      tip: "Find one object in your home for every color of the rainbow and arrange them in a bright curve on a table or rug.",
    },
    "guide-healthy": {
      kicker: "Learning Guide · Daily Wellness",
      title: "Healthy Habits For Every Kid",
      image: "./images/offer-img 1.webp",
      summary:
        "Small, steady habits help kids feel energetic, calm, and ready to learn throughout the day—from drinking enough water to winding down for sleep.",
      points: [
        "Water First: Sip water after outdoor play, meals, and waking up.",
        "Cozy Rest: Dim lights and swap screens for a book 30 minutes before bed.",
        "Move & Stretch: Active play keeps bodies strong and boosts happy moods.",
        "Wash Hands: Scrub with soap while humming a short favorite song.",
      ],
      tipLabel: "Daily Habit Check",
      tip: "Pick one tiny habit to celebrate this week—like putting your water bottle next to your backpack every morning!",
    },
    "guide-builders": {
      kicker: "Learning Guide · Early Math",
      title: "Early Builders",
      image: "./images/offer img2.webp",
      summary:
        "Stacking, balancing, and knocking towers down aren't just fun—they are a kid's very first lessons in gravity, shapes, counting, and patience.",
      points: [
        "Flat, wide bases help tall towers stay steady and balanced.",
        "Rebuilding after a wobble teaches resilience and problem solving.",
        "Words like 'above,' 'under,' 'next to,' and 'taller' build early math language.",
      ],
      tipLabel: "Try This Activity",
      tip: "Build a tiny bridge using two cups and a piece of folded cardstock. How many small blocks can it hold?",
    },
    "guide-colors": {
      kicker: "Learning Guide · Patterns",
      title: "Shapes & Colors",
      image: "./images/for girls.webp",
      summary:
        "Sorting wooden blocks or everyday objects by color and shape trains young brains to spot patterns—the foundation of both reading and math.",
      points: [
        "Start with simple AB patterns: red, blue, red, blue—what comes next?",
        "Notice shapes around you: circular plates, square windows, triangular roofs.",
        "Group items two different ways (first by color, then by shape or size).",
      ],
      tipLabel: "Try This Activity",
      tip: "Count how many rectangles and circles you can spot right now without leaving your seat!",
    },
    "topic-sleep": {
      kicker: "Habits & Skills · Sleep & Calm",
      title: "Cozy Bedtime Routine",
      image: "./images/Ricepudding Little Light.webp",
      summary:
        "A predictable bedtime order helps children feel safe and signals the brain that it is time to rest, grow, and recharge for tomorrow.",
      points: [
        "Warm, soft lighting feels gentler on sleepy eyes than bright overhead lamps.",
        "Follow the same simple rhythm: tidy up, wash up, story time, lights out.",
        "Most school-age kids need around 9–12 hours of sleep each night.",
      ],
      tipLabel: "Try This Activity",
      tip: "Before closing your eyes, name three good things that happened today—even tiny ones like a funny cloud or tasty snack.",
    },
    "topic-breathing": {
      kicker: "Habits & Skills · Mindfulness",
      title: "Calm Breathing Trick",
      image: "./images/Ricepuffy Little Light.webp",
      summary:
        "Everyone feels frustrated, nervous, or super excited sometimes. Slow belly breathing is a simple superpower kids can use anytime, anywhere.",
      points: [
        "Breathe in slowly through your nose like you are smelling a flower (count 1–2–3).",
        "Hold gently for one peaceful beat.",
        "Breathe out softly through your mouth like you are blowing a dandelion seed.",
      ],
      tipLabel: "Try This Activity",
      tip: "Trace up and down your five fingers as you take five slow breaths—it is called 'Five-Finger Breathing'!",
    },
    "topic-trees": {
      kicker: "Nature & Science · Nature",
      title: "How Trees Grow",
      image: "./images/Ricelogi Little Light.webp",
      summary:
        "Trees are some of the oldest and tallest living things on Earth. They give animals homes, offer cool shade, and release fresh oxygen into the air.",
      points: [
        "Roots anchor the tree underground and soak up water and nutrients.",
        "Leaves use sunlight, water, and air to make food for the whole tree.",
        "Counting rings inside a fallen tree trunk tells you how many years old it was!",
      ],
      tipLabel: "Try This Activity",
      tip: "Next time you go outside, gently feel the bark of a tree—is it bumpy, smooth, rough, or flaky?",
    },
    "topic-fungi": {
      kicker: "Nature & Science · Science",
      title: "Forest Fungi Wonders",
      image: "./images/Ricemogu Little Light.webp",
      summary:
        "Mushrooms aren't plants and they aren't animals—they belong to their own kingdom called fungi! They are nature's amazing recyclers.",
      points: [
        "Instead of seeds, mushrooms spread tiny specks called spores.",
        "Most of a fungus lives underground as thin threads helping soil stay rich.",
        "Safety Rule: Always look at wild mushrooms with your eyes—never touch or eat them.",
      ],
      tipLabel: "Safety & Science Tip",
      tip: "After a rainy day, spot fungi growing on old logs in a park and sketch the shapes of their caps from a safe distance.",
    },
    "topic-dinos": {
      kicker: "Nature & Science · Prehistory",
      title: "Dinosaur Discovery",
      image: "./images/Ricedino Little Light.webp",
      summary:
        "Dinosaurs roamed the Earth millions of years ago! Scientists called paleontologists study fossils—bones, footprints, and leaf prints turned to stone—to learn about them.",
      points: [
        "Many famous dinosaurs, like Triceratops and Brachiosaurus, were plant eaters.",
        "Dinosaurs came in all sizes, from tiny chicken-sized runners to giants taller than trees.",
        "Today's birds are actually distant living relatives of small feathered dinosaurs!",
      ],
      tipLabel: "Try This Activity",
      tip: "Press a toy figure's feet or a leaf gently into modeling clay to see how a fossil imprint forms.",
    },
    "topic-kindness": {
      kicker: "Habits & Skills · Life Skills",
      title: "Kindness & Sharing",
      image: "./images/Riceminty Little Light.webp",
      summary:
        "Kind words and small helpful actions build strong friendships and make homes and classrooms feel warm and welcoming for everyone.",
      points: [
        "Take turns during games so every player gets a chance to lead.",
        "Listen with quiet ears and friendly eyes when someone else is speaking.",
        "A simple 'thank you,' 'excuse me,' or smile can brighten someone's whole day.",
      ],
      tipLabel: "Try This Activity",
      tip: "Try one surprise kindness mission today—like helping pick up toys without being asked or drawing a thank-you note.",
    },
    "topic-tidy": {
      kicker: "Habits & Skills · School Habits",
      title: "Tidy Study Space",
      image: "./images/Ricemon Pencil Case.webp",
      summary:
        "When pencils, erasers, and notebooks each have a home, it's much easier to focus on drawing, reading, or homework without hunting for missing supplies.",
      points: [
        "Keep only the tools you need for right now on your desk or table.",
        "Put caps back on markers right after using them so they stay juicy.",
        "A quick 2-minute tidy-up song at the end of playtime keeps spaces calm.",
      ],
      tipLabel: "Try This Activity",
      tip: "Set a 2-minute timer and see if you can return all crayons and books to their cozy spots before time runs out!",
    },
    "topic-curiosity": {
      kicker: "Habits & Skills · Curiosity",
      title: "Power of Questions",
      image: "./images/Ricespud Mini Plush Toy.webp",
      summary:
        "Being curious means wondering how things work and staying open to learning something new every single day. Every big discovery starts with a question!",
      points: [
        "There is no such thing as a silly question when you are learning.",
        "If you don't know an answer, write it down to look up with a parent or book.",
        "Try asking 'What else could we try?' when a project doesn't work the first time.",
      ],
      tipLabel: "Try This Activity",
      tip: "Pick one everyday object (like a zipper or a shadow) and ask three 'Why?' or 'How?' questions about it.",
    },
    "daily-tips": {
      kicker: "Quick Reference",
      title: "6 Daily Tips for Happy Kids",
      image: "./images/baby-playing hero-img.webp",
      summary:
        "A quick, printable-style checklist of small daily moments that help kids stay curious, healthy, and kind.",
      points: [
        "Drink water throughout the day—especially after running and playing.",
        "Spend at least 15 minutes reading aloud or exploring picture books.",
        "Get fresh air and sunlight with a walk, stretch, or backyard game.",
        "Share one kind word or helping hand with someone in your family.",
        "Take three calm breaths whenever big feelings pop up.",
        "Do a quick 2-minute tidy-up before starting bedtime calm time.",
      ],
      tipLabel: "Note for Families",
      tip: "Small, joyful routines work far better than trying to be perfect every single day.",
    },
    "parent-guide": {
      kicker: "For Parents & Teachers",
      title: "Parent & Safety Guide",
      image: "./images/get-in-touch img.webp",
      summary:
        "Simple, practical reminders for safe play, screen-free curiosity, and gentle everyday learning with children aged 1–10+.",
      points: [
        "Check toy size and parts: keep small objects away from children under 3.",
        "Balance screen time with active movement, conversation, and hands-on play.",
        "Encourage open-ended questions like 'What do you notice?' or 'What would you try next?'",
        "Remind kids never to touch or eat unknown plants, berries, or wild mushrooms.",
        "Celebrate effort and curiosity—not just getting the 'right' answer.",
      ],
      tipLabel: "Safe Browsing Note",
      tip: "Learn Kids is 100% static and informational—no shopping carts, no ads, no accounts, and no external tracking.",
    },
    "privacy-note": {
      kicker: "Kid-Safe Website",
      title: "Privacy & Safety Note",
      image: "./images/kids-learn-logo.svg",
      summary:
        "Learn Kids is designed as a simple, static educational information website for families and classrooms.",
      points: [
        "No user accounts, login forms, or personal information are collected.",
        "No shopping cart, prices, checkout, or paid promotions exist on this site.",
        "All topic guides and search filtering run locally right inside your browser.",
      ],
      tipLabel: "Static Design",
      tip: "You can read every guide offline once the page files are saved on your computer.",
    },
  };

  const infoModal = document.getElementById("info-modal");
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("topic-search-input");
  const searchResults = document.getElementById("search-results-list");
  let lastFocusedEl = null;

  function openInfoModal(id, triggerEl) {
    const data = INFO_TOPICS[id];
    if (!data || !infoModal) return;

    lastFocusedEl = triggerEl || document.activeElement;
    document.getElementById("info-modal-kicker").textContent = data.kicker;
    document.getElementById("info-modal-title").textContent = data.title;
    document.getElementById("info-modal-summary").textContent = data.summary;
    document.getElementById("info-modal-tip-label").textContent = data.tipLabel || "Try This Activity";
    document.getElementById("info-modal-tip").textContent = data.tip;

    const img = document.getElementById("info-modal-img");
    img.src = data.image;
    img.alt = data.title;

    const pointsList = document.getElementById("info-modal-points");
    pointsList.innerHTML = "";
    data.points.forEach(function (pt) {
      const li = document.createElement("li");
      li.textContent = pt;
      pointsList.appendChild(li);
    });

    infoModal.classList.add("is-open");
    infoModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    const closeBtn = infoModal.querySelector(".info-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeInfoModal() {
    if (!infoModal || !infoModal.classList.contains("is-open")) return;
    infoModal.classList.remove("is-open");
    infoModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function renderSearchResults(query) {
    if (!searchResults) return;
    const q = (query || "").trim().toLowerCase();
    const entries = Object.keys(INFO_TOPICS).map(function (key) {
      return { id: key, data: INFO_TOPICS[key] };
    });

    const filtered = !q
      ? entries.slice(0, 8)
      : entries.filter(function (item) {
          const d = item.data;
          const haystack = [d.title, d.kicker, d.summary, d.tip]
            .concat(d.points)
            .join(" ")
            .toLowerCase();
          return haystack.indexOf(q) !== -1;
        });

    searchResults.innerHTML = "";
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = "No matching topics found. Try searching for panda, colors, sleep, or ages!";
      searchResults.appendChild(empty);
      return;
    }

    filtered.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";

      const img = document.createElement("img");
      img.src = item.data.image;
      img.alt = "";

      const meta = document.createElement("div");
      meta.className = "search-result-meta";

      const h4 = document.createElement("h4");
      h4.textContent = item.data.title;

      const p = document.createElement("p");
      p.textContent = item.data.kicker;

      meta.appendChild(h4);
      meta.appendChild(p);
      btn.appendChild(img);
      btn.appendChild(meta);

      btn.addEventListener("click", function () {
        closeSearchModal(false);
        openInfoModal(item.id, document.getElementById("open-search-btn"));
      });

      searchResults.appendChild(btn);
    });
  }

  function openSearchModal() {
    if (!searchModal) return;
    lastFocusedEl = document.activeElement;
    renderSearchResults(searchInput ? searchInput.value : "");
    searchModal.classList.add("is-open");
    searchModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    if (searchInput) {
      setTimeout(function () {
        searchInput.focus();
      }, 30);
    }
  }

  function closeSearchModal(restoreFocus) {
    if (!searchModal || !searchModal.classList.contains("is-open")) return;
    searchModal.classList.remove("is-open");
    searchModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (restoreFocus !== false && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  // Click and keyboard activation for modal triggers
  document.addEventListener("click", function (e) {
    const trigger = e.target.closest("[data-modal-id]");
    if (trigger) {
      e.preventDefault();
      openInfoModal(trigger.getAttribute("data-modal-id"), trigger);
      return;
    }

    if (e.target.closest("[data-close-modal]")) {
      closeInfoModal();
      return;
    }

    if (e.target.closest("[data-close-search]")) {
      closeSearchModal(true);
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeInfoModal();
      closeSearchModal(true);
      return;
    }

    if (e.key === "Enter" || e.key === " ") {
      const target = e.target;
      if (target && target.matches && target.matches("[data-modal-id][role='button'], .arrival-btn[role='button'], .hamburger[role='button']")) {
        e.preventDefault();
        target.click();
      }
    }
  });

  const openSearchBtn = document.getElementById("open-search-btn");
  if (openSearchBtn) {
    openSearchBtn.addEventListener("click", openSearchModal);
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearchResults(searchInput.value);
    });
  }

  // Close mobile menu when clicking a navigation link
  const navMenu = document.querySelector(".nav-links");
  const hamburger = document.querySelector(".hamburger");
  if (navMenu && hamburger) {
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (navMenu.classList.contains("active")) {
          hamburger.classList.remove("active");
          navMenu.classList.remove("active");
          hamburger.setAttribute("aria-expanded", "false");
          document.body.classList.remove("no-scroll");
        }
      });
    });

    hamburger.addEventListener("click", function () {
      const expanded = hamburger.classList.contains("active");
      hamburger.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  // FAQ Accordion (used on contact.html and guides.html)
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      const answer = item ? item.querySelector(".faq-answer") : null;
      if (!item || !answer) return;

      const isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-question");
          const otherAns = other.querySelector(".faq-answer");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherAns) otherAns.style.display = "none";
        }
      });

      if (isOpen) {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        answer.style.display = "none";
      } else {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.display = "block";
      }
    });
  });

  // Static feedback/question form (no backend, shows friendly message)
  const feedbackForm = document.getElementById("kids-feedback-form");
  const feedbackMsg = document.getElementById("feedback-success-msg");
  if (feedbackForm && feedbackMsg) {
    feedbackForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameInput = feedbackForm.querySelector("[name='parent-name']");
      const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Friend";
      feedbackMsg.textContent =
        "Thank you, " +
        name +
        "! This is a static website preview, so no message was sent or saved online—your note stays private on your device.";
      feedbackMsg.classList.add("is-visible");
      feedbackForm.reset();
    });
  }
})();
