// 📚 საწყისი მონაცემები
let items = [
  { title: "ჯაყოს ხიზნები", category: "ქართული", price: 15 },
  { title: "გრაფი მონტე-კრისტო", category: "სათავგადასავლო", price: 20 },
  { title: "მისტერ დარსი", category: "რომანი", price: 18 },
  { title: "სამი მუშკეტერი", category: "კლასიკა", price: 22 },
  { title: "ჰარი პოტერი", category: "უცხოური", price: 25 },
];

// 🔖 ფიქსირებული კატეგორიები
const allCategories = [
  "სათავგადასავლო",
  "კლასიკა",
  "რომანი",
  "თანამედროვე",
  "საბავშვო",
  "ქართული",
  "უცხოური"
];

// 🅰️ სტრინგის მეთოდები
function capitalizeTitle(title) {
  if (!title) return "";
  return title.charAt(0).toUpperCase() + title.slice(1);
}

function createSlug(title) {
  if (!title) return "";
  return title.toLowerCase().replaceAll(' ', '-');
}

// 🔽 კატეგორიის სელექტორის შევსება
function populateCategoryFilter() {
  const select = document.getElementById("categoryFilter");
  select.innerHTML = '<option value="">ყველა კატეგორია</option>';
  allCategories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}

// 📋 ელემენტების რენდერი
function renderList() {
  const list = document.getElementById("list");
  const search = document.getElementById("searchInput").value.toLowerCase();
  const filter = document.getElementById("categoryFilter").value;

  list.innerHTML = "";

  let filtered = items.filter(item =>
    item.title.toLowerCase().includes(search) &&
    (filter === "" || item.category === filter)
  );

  document.getElementById("counter").textContent = `🔍 ნაჩვენებია: ${filtered.length}`;

  if (filtered.length === 0) {
    list.innerHTML = "<p>❌ არ მოიძებნა</p>";
    return;
  }

  filtered.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    const title = capitalizeTitle(item.title);
    const slug = createSlug(item.title);
    div.innerHTML = `
      <strong>${title}</strong> (${item.category}) - $${item.price}<br>
      <small>Slug: ${slug}</small>
    `;
    list.appendChild(div);
  });
}

// 🅱️ კატეგორიების სტატისტიკა
function renderStats() {
  const statsDiv = document.getElementById("stats");
  const counts = {};

  allCategories.forEach(cat => counts[cat] = 0);
  items.forEach(item => {
    if (counts.hasOwnProperty(item.category)) {
      counts[item.category]++;
    }
  });

  const statsText = Object.entries(counts)
    .map(([cat, count]) => `${cat}: ${count}`)
    .join(" | ");

  statsDiv.textContent = `📊 სტატისტიკა — ${statsText}`;
}

// ➕ ახლის დამატება
document.getElementById("addNew").addEventListener("click", () => {
  const rawTitle = prompt("შეიყვანე სათაური:", "ახალი წიგნი");
  const rawCategory = prompt("კატეგორია (მხოლოდ ჩამონათვალიდან):\n" + allCategories.join(", "));
  const rawPrice = prompt("ფასი:", "10");

  if (!rawTitle || !rawCategory || rawPrice === null) {
    alert("❌ ყველა ველი სავალდებულოა!");
    return;
  }

  const title = rawTitle.trim().toLowerCase();
  const category = rawCategory.trim();
  const price = Number(rawPrice);

  if (!allCategories.includes(category)) {
    alert("⚠️ მიუთითე კატეგორია მხოლოდ ჩამონათვალიდან!");
    return;
  }

  if (isNaN(price) || price < 0) {
    alert("⚠️ მიუთითე სწორი ფასი!");
    return;
  }

  const newItem = { title, category, price };
  items.push(newItem);
  renderList();
  renderStats();
});

// 🖱️ ძიება და ფილტრი
document.getElementById("searchInput").addEventListener("input", renderList);
document.getElementById("categoryFilter").addEventListener("change", renderList);

// 🚀 სტარტი
populateCategoryFilter();
renderList();
renderStats();

