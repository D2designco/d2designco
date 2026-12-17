
const projects = [
    
{
    title: "Modern Two-Storey Residential Exterior",
    category: "3d",
    label: "3D Modeling & Rendering",
    description: "Modern minimalist residential exterior visualization featuring glass balcony railings, wood accents, perimeter fencing, carport, landscaping, and daytime and nighttime perspectives.",
    images: [
        "residential-3d-03.webp",
        "residential-3d-01.webp",
        "residential-3d-02.webp",
        "residential-3d-04.webp",
        "residential-3d-05.webp",
        "residential-3d-06.webp",
        "residential-3d-07.webp"
    ]
},

    {
        title: "Custom Furniture & Millwork",
        category: "furniture",
        label: "Furniture Detailing",
        description: "Detailed plans, elevations, sections and material annotations.",
        images: [
            "1.png"
        ]
    },
    {
        title: "Technical Drawing Workflow",
        category: "cad",
        label: "CAD Drafting",
        description: "AutoCAD drafting and technical drawing preparation.",
        images: [
            "Screenshot 2026-06-26 072120.png"
        ]
    },
    {
        title: "SketchUp Concept Modeling",
        category: "3d",
        label: "3D Visualization",
        description: "Three-dimensional models for architectural presentation.",
        images: [
            "Screenshot 2026-06-26 094135.png"
        ]
    },
    {
        title: "Hospital Renovation & As-Built Drawings",
        category: "cad",
        label: "Institutional Drafting",
        description: "Multi-level architectural drawings, floor plan revisions and proposed space layouts.",
        images: [
            "hospital-01.jpg",
            "hospital-02.jpg",
            "hospital-03.jpg",
            "hospital-04.jpg",
            "hospital-05.jpg"
        ]
    },
    {
        title: "Commercial Building CAD Drawings",
        category: "cad",
        label: "Commercial Drafting",
        description: "Technical CAD drawings for commercial building documentation.",
        images: [
            "commercial-01.jpg",
            "commercial-02.jpg",
            "commercial-03.jpg"
        ]
    },
    {
        title: "Proposed Fence and Gate",
        category: "cad",
        label: "Architectural Detailing",
        description: "Technical drafting and detailing for a proposed fence and gate.",
        images: [
            "fence-gate-01.jpg"
        ]
    },
    {
        title: "SDP Anika Structural Drawings",
        category: "cad",
        label: "Structural Drafting",
        description: "Structural CAD drafting and technical documentation.",
        images: [
            "sdp-anika-01.jpg"
        ]
    }
];

const grid = document.getElementById("project-grid");
const gallery = document.getElementById("gallery");
const galleryImage = document.getElementById("gallery-image");
const galleryTitle = document.getElementById("gallery-title");
const imageCounter = document.getElementById("image-counter");
const originalImage = document.getElementById("original-image");
const prevButton = document.getElementById("prev-image");
const nextButton = document.getElementById("next-image");

let currentProject = 0;
let currentImage = 0;

// Create project cards
projects.forEach((project, index) => {
    const card = document.createElement("article");

    card.className = "project-card";
    card.dataset.category = project.category;

    card.innerHTML = `
        <button class="project-cover"
                aria-label="View ${project.title}">
            <img src="${project.images[0]}"
                 alt="${project.title}"
                 loading="lazy">
            <span class="image-count">
                ${project.images.length}
                ${project.images.length === 1 ? "Image" : "Images"}
            </span>
        </button>

        <div class="project-info">
            <span class="project-category">
                ${project.label.toUpperCase()}
            </span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <button class="view-project">
                View Project
            </button>
        </div>
    `;

    card.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
            openGallery(index);
        });
    });

    grid.appendChild(card);
});

// Project filters
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        document.querySelectorAll(".project-card").forEach(card => {
            card.hidden = filter !== "all" &&
                card.dataset.category !== filter;
        });
    });
});

// Open project gallery
function openGallery(index) {
    currentProject = index;
    currentImage = 0;

    updateGallery();

    gallery.showModal();
    document.body.style.overflow = "hidden";
}

// Update image and counter
function updateGallery() {
    const project = projects[currentProject];

    galleryTitle.textContent = project.title;
    galleryImage.src = project.images[currentImage];

    galleryImage.alt =
        project.title + " - Sheet " + (currentImage + 1);

    originalImage.href = project.images[currentImage];

    imageCounter.textContent =
        `${currentImage + 1} / ${project.images.length}`;

    prevButton.disabled = currentImage === 0;

    nextButton.disabled =
        currentImage === project.images.length - 1;
}

// Previous image
prevButton.addEventListener("click", () => {
    if (currentImage > 0) {
        currentImage--;
        updateGallery();
    }
});

// Next image
nextButton.addEventListener("click", () => {
    const total = projects[currentProject].images.length;

    if (currentImage < total - 1) {
        currentImage++;
        updateGallery();
    }
});

// Close gallery
document.getElementById("close-gallery")
    .addEventListener("click", () => {
        gallery.close();
    });

gallery.addEventListener("close", () => {
    document.body.style.overflow = "";
});

// Keyboard navigation
document.addEventListener("keydown", event => {
    if (!gallery.open) return;

    if (event.key === "ArrowRight") {
        nextButton.click();
    }

    if (event.key === "ArrowLeft") {
        prevButton.click();
    }
});
