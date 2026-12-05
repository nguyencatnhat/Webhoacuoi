const flowerCatalog = [
  {
    key: "calla",
    id: "calla-lily-section",
    name: "Hoa rum",
    description: "Các mẫu lấy hoa rum làm hoa chính, từ dáng tối giản đến dáng rủ.",
    styles: [
      { title: "Rum trắng thanh thoát", images: ["1796378080348_1898307300997646355_1898307300997646355_0051c3a1f7ffe006d59fbf9f89f9b452.jpg"] },
      { title: "Rum trắng dáng bó tròn", images: ["1796378095652_1898307300997646355_1898307300997646355_28706ac725ebfaa6584c8a802202e4be.jpg", "1796379890936_1898307300997646355_1898307300997646355_c3abd2a0c150928fdaeccdb94947e1e6.jpg"] },
      { title: "Rum đỏ tía phối sắc trầm", images: ["1796378121507_1898307300997646355_1898307300997646355_6c4d18f86081ce3a8795c6fec110bb38.jpg", "1796378546983_1898307300997646355_1898307300997646355_827f2a0fc5ca6dc048efa6c8f9cc5ac2.jpg"] },
      { title: "Rum hồng phấn", images: ["1796378482318_1898307300997646355_1898307300997646355_fabcfd87bd207505ea1534330c14021b.jpg"] },
      { title: "Rum tím trầm", images: ["1796379054593_1898307300997646355_1898307300997646355_77dad3ae9cb4eb1a11d8bce48dbddce9.jpg"] },
      { title: "Rum trắng phối hoa rủ", images: ["1796379323803_1898307300997646355_1898307300997646355_5f77cffe4b4f026df9c7f2c1f335769b.jpg"] },
      { title: "Rum trắng dáng tròn", images: ["1796379323814_1898307300997646355_1898307300997646355_ba27faedfc6cbc41b75cd99c3e5de88e.jpg"] },
      { title: "Rum trắng cầm tay", images: ["1796379890848_1898307300997646355_1898307300997646355_90196d905102e250dc25c9dbba7f9540.jpg"] },
      { title: "Rum trắng dáng rủ", images: ["1796379890892_1898307300997646355_1898307300997646355_87af13fe668c086a33d40a3d2adae3c7.jpg"] },
      { title: "Rum trắng phối lá xanh", images: ["1796379890959_1898307300997646355_1898307300997646355_b2f0f110e47ff35f1e40ce4a16a68661.jpg"] },
      { title: "Rum hồng phối hoa phụ và cỏ lau", images: ["1796379890966_1898307300997646355_1898307300997646355_48b4817394fab529a321e193372c50db.jpg"] },
      { title: "Rum đỏ dáng tự nhiên", images: ["1796379891005_1898307300997646355_1898307300997646355_d8a781b2e4fd183735eff7e9e6288957.jpg"] },
      { title: "Rum đỏ dáng bó dài", images: ["1796379890986_1898307300997646355_1898307300997646355_c5b35d112ab6bcb67724f8bc683d1718.jpg"] },
      { title: "Rum trắng dáng bó dài", images: ["1796380608887_1898307300997646355_1898307300997646355_684daf672b8bcb6aeaefa3f5a389714e.jpg"] },
      { title: "Rum hồng cho ngày cưới", images: ["tiktok-calla-prewedding.avif"] },
      { title: "Rum trắng tối giản", images: ["tiktok-calla-white.avif"] }
    ]
  },
  {
    key: "protea",
    id: "king-protea-section",
    name: "King Protea",
    description: "Bó hoa cưới lấy King Protea làm điểm nhấn.",
    styles: [
      { title: "King Protea đỏ nổi bật", images: ["1796379213275_1898307300997646355_1898307300997646355_c0e7930b5112f4ce5a3e191c221667c5.jpg"] },
      { title: "Protea hồng dáng rủ", images: ["hoa-cuoi-06.jpg"] },
      { title: "Protea hồng dáng tròn", images: ["hoa-cuoi-07.jpg"] },
      { title: "Protea hồng điểm nhấn", images: ["hoa-cuoi-08.jpg"] },
      { title: "Protea hồng phối hoa trắng", images: ["hoa-cuoi-09.jpg"] },
      { title: "Protea hồng phối sắc đỏ", images: ["hoa-cuoi-10.jpg"] },
      { title: "Protea hồng phối lá xanh", images: ["hoa-cuoi-11.jpg"] },
      { title: "Protea đỏ phối lá xanh", images: ["hoa-cuoi-12.jpg"] },
      { title: "Protea hồng phối sắc trầm", images: ["hoa-cuoi-13.jpg"] },
      { title: "Protea hồng phối ngọc trai", images: ["hoa-cuoi-14.jpg"] },
      { title: "Protea dáng tự nhiên", images: ["hoa-cuoi-15.jpg"] }
    ]
  },
  {
    key: "lotus",
    id: "lotus-section",
    name: "Hoa sen",
    description: "Bó sen tươi với đài sen và sắc hồng trắng tự nhiên.",
    styles: [
      { title: "Sen trắng phối đài sen", images: ["1796379054614_1898307300997646355_1898307300997646355_8f9986e8d2bb78361d668e8627655d5a.jpg"] },
      { title: "Sen hồng phối sen trắng", images: ["1796380608862_1898307300997646355_1898307300997646355_f1d04774d012e9ddf183f8e76c29a71b.jpg"] }
    ]
  },
  {
    key: "peony",
    id: "peony-section",
    name: "Hoa mẫu đơn",
    description: "Mẫu đơn làm hoa chính, có lựa chọn sắc hồng và trắng.",
    styles: [
      { title: "Mẫu đơn hồng lãng mạn", images: ["1796380135922_1898307300997646355_1898307300997646355_4c1d5106befada638a92149cb8a5e641.jpg"] },
      { title: "Mẫu đơn trắng tinh khôi", images: ["1796380608918_1898307300997646355_1898307300997646355_89f55f884046c2df8f8279bc543d71f5.jpg"] }
    ]
  },
  {
    key: "rose",
    id: "rose-section",
    name: "Hoa hồng",
    description: "Bó hoa cưới lấy hoa hồng làm điểm nhấn.",
    styles: [
      { title: "Hoa hồng phấn phối rum trắng", images: ["1796379890951_1898307300997646355_1898307300997646355_bc56578f10700c369e874eda75a2de2a.jpg"] },
      { title: "Hoa hồng cam cầm tay", images: ["1796380135960_1898307300997646355_1898307300997646355_d4b58952288e0385f6f26da9ffed60b5.jpg"] }
    ]
  },
  {
    key: "anthurium",
    id: "anthurium-section",
    name: "Hồng môn",
    description: "Hồng môn làm hoa chính, phối sắc trắng bạc hoặc hồng.",
    styles: [
      { title: "Hồng môn ánh bạc", images: ["1796379890906_1898307300997646355_1898307300997646355_e2b0aabdf8b2c1915d4fed75fd8fafdc.jpg"] },
      { title: "Hồng môn hồng dịu", images: ["1796379890926_1898307300997646355_1898307300997646355_af310c48c5f9b194054edb068169c544.jpg"] }
    ]
  },
  {
    key: "phalaenopsis",
    id: "phalaenopsis-section",
    name: "Lan hồ điệp",
    description: "Lan hồ điệp trắng và tím trong các dáng bó riêng biệt.",
    styles: [
      { title: "Lan trắng phối hồng môn", images: ["1796379890917_1898307300997646355_1898307300997646355_eb9582ca7c4d560f1fe7e0c868cba522.jpg"] },
      { title: "Lan trắng dáng rủ", images: ["1796379890979_1898307300997646355_1898307300997646355_3cab8a74370f9ba7df25fb2d54067eb9.jpg"] },
      { title: "Lan tím phối trắng", images: ["1796379890992_1898307300997646355_1898307300997646355_ffb16e545f82e310d34ea961a522ecf9.jpg"] }
    ]
  },
  {
    key: "ranunculus",
    id: "ranunculus-section",
    name: "Hoa mao lương",
    description: "Mao lương trắng xếp lớp, tạo dáng bó tròn mềm mại.",
    styles: [
      { title: "Mao lương trắng thanh lịch", images: ["1796379890999_1898307300997646355_1898307300997646355_75eb2958f552345ea29e25ac4e11cb07.jpg"] },
      { title: "Mao lương trắng dáng tròn", images: ["1796380608905_1898307300997646355_1898307300997646355_fc2eada88f8be2b9d432dae00e5c6c4d.jpg"] }
    ]
  },
  {
    key: "gerbera",
    id: "gerbera-section",
    name: "Hoa đồng tiền",
    description: "Mẫu đỏ rực rỡ với hoa đồng tiền làm điểm nhấn.",
    styles: [
      { title: "Đồng tiền đỏ nổi bật", images: ["1796379890874_1898307300997646355_1898307300997646355_31c314b04a90cfec51ca7ce2c0a08a92.jpg"] }
    ]
  },
  {
    key: "mixed",
    id: "mixed-flower-section",
    name: "Bó hoa phối",
    description: "Những thiết kế kết hợp nhiều loài hoa hài hòa về màu sắc và dáng hoa.",
    styles: [
      { title: "Phối trắng thanh lịch", images: ["1796379890944_1898307300997646355_1898307300997646355_ecac44d83417099963ff4f6cafe9536d.jpg"] },
      { title: "Bó phối trắng dáng rủ", images: ["1796379890972_1898307300997646355_1898307300997646355_f6c0b8ab9209e3e0878380e64e94b508.jpg"] },
      { title: "Bó hoa phối tông hồng", images: ["hoa-cuoi-05.jpg"] }
    ]
  }
];

const catalogImagePath = (filename) => `images/${filename}`;

function renderFlowerNavigation() {
  const isShopPage = Boolean(document.querySelector(".shop-page"));
  document.querySelectorAll("#flower-menu").forEach((menu) => {
    menu.replaceChildren();
    const allLink = document.createElement("a");
    allLink.href = isShopPage ? "#bo-suu-tap" : "mau-hoa.html";
    allLink.textContent = "Tất cả mẫu hoa cưới";
    menu.append(allLink);

    flowerCatalog.forEach((flower) => {
      const link = document.createElement("a");
      link.href = isShopPage ? `#${flower.id}` : `mau-hoa.html#${flower.id}`;
      link.textContent = flower.name;
      menu.append(link);
    });
  });
}

function renderHomeFlowerCatalog() {
  const list = document.querySelector(".home-flower-list");
  if (!list) return;
  list.replaceChildren();

  flowerCatalog.forEach((flower, index) => {
    const firstStyle = flower.styles[0];
    const card = document.createElement("article");
    card.className = "home-flower-card";

    const top = document.createElement("div");
    top.className = "home-flower-card-top";
    top.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><small>${flower.styles.length} MẪU</small>`;

    const photoLink = document.createElement("a");
    photoLink.className = "home-flower-photo lightbox-trigger";
    photoLink.href = catalogImagePath(firstStyle.images[0]);
    photoLink.dataset.lightboxTitle = `${flower.name} — ${firstStyle.title}`;
    photoLink.setAttribute("aria-label", `Mở ảnh lớn: ${flower.name} — ${firstStyle.title}`);
    const photo = document.createElement("img");
    photo.src = catalogImagePath(firstStyle.images[0]);
    photo.alt = `${flower.name} — ${firstStyle.title}`;
    photo.loading = "lazy";
    photo.decoding = "async";
    photoLink.append(photo);

    const title = document.createElement("h3");
    title.textContent = flower.name;

    const styles = document.createElement("ul");
    styles.className = "home-flower-styles";
    flower.styles.slice(0, 3).forEach((sample) => {
      const item = document.createElement("li");
      item.textContent = sample.title;
      styles.append(item);
    });
    if (flower.styles.length > 3) {
      const more = document.createElement("li");
      more.textContent = `+ ${flower.styles.length - 3} mẫu`;
      styles.append(more);
    }

    const link = document.createElement("a");
    link.href = `mau-hoa.html#${flower.id}`;
    link.innerHTML = 'Xem các kiểu mẫu <span aria-hidden="true">↗</span>';
    card.append(top, photoLink, title, styles, link);
    list.append(card);
  });
}

function renderShopFlowerCatalog() {
  const shop = document.querySelector(".shop-main");
  if (!shop) return;
  const emptyState = shop.querySelector("#shop-empty-state");
  shop.querySelectorAll(".shop-category").forEach((section) => section.remove());

  const totalStyles = flowerCatalog.reduce((total, flower) => total + flower.styles.length, 0);
  const resultCount = shop.querySelector("#shop-results");
  if (resultCount) resultCount.textContent = `Hiển thị ${totalStyles} mẫu hoa`;

  const categoryList = document.querySelector(".shop-category-list");
  if (categoryList) {
    categoryList.replaceChildren();
    flowerCatalog.forEach((flower) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${flower.id}`;
      link.append(document.createTextNode(flower.name));
      const count = document.createElement("span");
      count.textContent = `${flower.styles.length} mẫu`;
      link.append(count);
      item.append(link);
      categoryList.append(item);
    });
  }

  flowerCatalog.forEach((flower) => {
    const section = document.createElement("section");
    section.className = "flower-type-section shop-category";
    section.id = flower.id;
    section.setAttribute("aria-labelledby", `${flower.id}-title`);

    const heading = document.createElement("div");
    heading.className = "shop-category-heading";
    const title = document.createElement("h2");
    title.id = `${flower.id}-title`;
    title.textContent = flower.name;
    const description = document.createElement("p");
    description.textContent = flower.description;
    heading.append(title, description);

    const grid = document.createElement("div");
    grid.className = "shop-product-grid";

    flower.styles.forEach((sample, index) => {
      const card = document.createElement("details");
      card.className = "shop-product-card";
      card.dataset.flowers = flower.key;
      card.dataset.flowerName = flower.name;
      card.dataset.flowerOrder = String(index + 1);
      card.dataset.title = sample.title;

      const cover = document.createElement("img");
      cover.className = "shop-product-cover lightbox-trigger";
      cover.src = catalogImagePath(sample.images[0]);
      cover.alt = `${flower.name} — ${sample.title}`;
      cover.loading = "lazy";
      cover.decoding = "async";
      cover.dataset.lightboxTitle = `${flower.name} — ${sample.title}`;
      cover.setAttribute("role", "button");
      cover.tabIndex = 0;
      cover.setAttribute("aria-label", `Mở ảnh lớn: ${flower.name} — ${sample.title}`);

      const summary = document.createElement("summary");
      const summaryText = document.createElement("span");
      summaryText.className = "shop-product-summary-text";
      const indexLabel = document.createElement("span");
      indexLabel.className = "shop-product-index";
      indexLabel.textContent = `KIỂU MẪU ${String(index + 1).padStart(2, "0")}`;
      const sampleTitle = document.createElement("span");
      sampleTitle.className = "shop-product-title";
      sampleTitle.textContent = sample.title;
      summaryText.append(indexLabel, sampleTitle);
      summary.append(cover, summaryText);

      const gallery = document.createElement("div");
      gallery.className = "shop-sample-gallery";
      sample.images.forEach((filename, photoIndex) => {
        const figure = document.createElement("figure");
        figure.className = "shop-sample-photo";
        const zoomButton = document.createElement("button");
        zoomButton.className = "shop-sample-zoom lightbox-trigger";
        zoomButton.type = "button";
        zoomButton.dataset.lightboxTitle = `${flower.name} — ${sample.title}`;
        zoomButton.setAttribute("aria-label", `Mở ảnh lớn: ${flower.name} — ${sample.title}`);
        const image = document.createElement("img");
        image.src = catalogImagePath(filename);
        image.alt = `${flower.name} — ${sample.title} — ảnh ${photoIndex + 1}`;
        image.loading = "lazy";
        image.decoding = "async";
        const caption = document.createElement("figcaption");
        caption.textContent = `${flower.name} — ${sample.title} · Ảnh ${photoIndex + 1}`;
        zoomButton.append(image);
        figure.append(zoomButton, caption);
        gallery.append(figure);
      });

      card.append(summary, gallery);
      grid.append(card);
    });

    section.append(heading, grid);
    shop.insertBefore(section, emptyState);
  });
}

renderFlowerNavigation();
renderHomeFlowerCatalog();
renderShopFlowerCatalog();
