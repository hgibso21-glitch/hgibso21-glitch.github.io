const introductionForm = document.querySelector("#introduction-form");
const generatedOutput = document.querySelector("#generated-output");
const coursesContainer = document.querySelector("#courses-container");
const pictureUpload = document.querySelector("#picture-upload");
const pictureData = document.querySelector("#picture-data");
const picturePreview = document.querySelector("#picture-preview");

function value(name) {
    const field = introductionForm.elements.namedItem(name);
    if (!field || !("value" in field) || typeof field.value !== "string") {
        return "";
    }

    return field.value.trim();
}

function getIntroductionData() {
    const courseRows = [...coursesContainer.querySelectorAll("[data-course-row]")];
    const footerLabels = [...introductionForm.querySelectorAll('[name="footer-label"]')];
    const footerUrls = [...introductionForm.querySelectorAll('[name="footer-url"]')];

    return {
        firstName: value("first-name"),
        middleName: value("middle-name"),
        nickname: value("nickname"),
        lastName: value("last-name"),
        acknowledgment: value("acknowledgement"),
        acknowledgmentDate: value("acknowledgement-date"),
        prettyNameDivider: value("pretty-name-divider"),
        adjectives: value("mascot-adjective"),
        animal: value("mascot-animal"),
        img: pictureData.value,
        pictureAlt: value("picture-alt"),
        caption: value("picture-caption"),
        personalInfo: {
            statement: value("personal-statement"),
            personalBackground: value("personal-background"),
            professionalBackground: value("professional-background"),
            academicBackground: value("academic-background"),
            primaryWorkComputer: value("primary-work-computer"),
            primaryWorkLocation: value("primary-work-location"),
            alternateComputerLocation: value("alternate-computer-location")
        },
        courses: courseRows.map((row) => ({
            department: row.querySelector('[name="course-department"]').value.trim(),
            courseNumber: row.querySelector('[name="course-number"]').value.trim(),
            courseTitle: row.querySelector('[name="course-title"]').value.trim(),
            reasonForTaking: row.querySelector('[name="course-reason"]').value.trim()
        })),
        quote: value("quote"),
        quoteAuthor: value("quote-author"),
        funnyItem: value("funny-item"),
        somethingToShare: value("something-to-share"),
        footerLinks: footerLabels.map((label, index) => ({
            label: label.value.trim(),
            url: footerUrls[index].value.trim()
        }))
    };
}

function escapeHtml(valueToEscape) {
    return valueToEscape.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function escapeXml(valueToEscape) {
    return valueToEscape.replace(/[&<>]/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;"
    })[character]);
}

function generateHtml(data) {
    const courses = data.courses.map((course) => (
        `      <li><strong>${escapeHtml(course.department)}${escapeHtml(course.courseNumber)}</strong> - ${escapeHtml(course.courseTitle)}: ${escapeHtml(course.reasonForTaking)}</li>`
    )).join("\n");
    const footerLinks = data.footerLinks.map((link) => (
        `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`
    )).join(" |\n");
    const nameParts = [data.firstName, data.middleName, data.lastName].filter(Boolean);

    return [
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '  <meta charset="UTF-8">',
        '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
        `  <title>${escapeHtml(nameParts.join(" "))}'s ${escapeHtml(data.adjectives)} ${escapeHtml(data.animal)} | ITIS3135 | Introduction</title>`,
        '  <link rel="stylesheet" href="styles/default.css">',
        "</head>",
        "<body>",
        "  <main>",
        "    <h2>Introduction</h2>",
        `    <h6>${escapeHtml(nameParts.join(" "))} ${escapeHtml(data.prettyNameDivider)} ${escapeHtml(data.adjectives)} ${escapeHtml(data.animal)}</h6>`,
        "    <figure>",
        `      <img src="${escapeHtml(data.img)}" alt="${escapeHtml(data.pictureAlt)}" class="profile-image">`,
        `      <figcaption><em>${escapeHtml(data.caption)}</em></figcaption>`,
        "    </figure>",
        "    <ul class=\"list\">",
        `      <li><strong>Personal Background:</strong> ${escapeHtml(data.personalInfo.personalBackground)}</li>`,
        `      <li><strong>Professional Background:</strong> ${escapeHtml(data.personalInfo.professionalBackground)}</li>`,
        `      <li><strong>Academic Background:</strong> ${escapeHtml(data.personalInfo.academicBackground)}</li>`,
        `      <li><strong>Primary Work Computer:</strong> ${escapeHtml(data.personalInfo.primaryWorkComputer)}</li>`,
        `      <li><strong>Primary Work Location:</strong> ${escapeHtml(data.personalInfo.primaryWorkLocation)}</li>`,
        `      <li><strong>Alternate Computer:</strong> ${escapeHtml(data.personalInfo.alternateComputerLocation)}</li>`,
        "      <li><strong>Courses I'm Taking, &amp; Why:</strong>",
        "        <ol class=\"list-nested\">",
        courses,
        "        </ol>",
        "      </li>",
        `      <li><strong>Funny/Interesting Item to Remember me by:</strong> ${escapeHtml(data.funnyItem)}</li>`,
        "    </ul>",
        `    <blockquote>\"${escapeHtml(data.quote)}\" <em>~ ${escapeHtml(data.quoteAuthor)}</em></blockquote>`,
        `    <p>${escapeHtml(data.somethingToShare)}</p>`,
        "    <nav>",
        footerLinks,
        "    </nav>",
        "  </main>",
        "</body>",
        "</html>"
    ].join("\n");
}

function xmlTag(name, text) {
    return `  <${name}>${escapeXml(text)}</${name}>`;
}

function generateXml(data) {
    const courseXml = data.courses.map((course) => [
        "  <course>",
        xmlTag("department", course.department),
        xmlTag("courseNumber", course.courseNumber),
        xmlTag("courseTitle", course.courseTitle),
        xmlTag("reasonForTaking", course.reasonForTaking),
        "  </course>"
    ].join("\n")).join("\n");

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        "<introduction>",
        xmlTag("firstName", data.firstName),
        xmlTag("middleName", data.middleName),
        xmlTag("nickname", data.nickname),
        xmlTag("lastName", data.lastName),
        xmlTag("acknowledgment", data.acknowledgment),
        xmlTag("acknowledgmentDate", data.acknowledgmentDate),
        xmlTag("prettyNameDivider", data.prettyNameDivider),
        xmlTag("adjectives", data.adjectives),
        xmlTag("animal", data.animal),
        xmlTag("img", data.img),
        xmlTag("pictureAlt", data.pictureAlt),
        xmlTag("caption", data.caption),
        "  <personalInfo>",
        ...Object.entries(data.personalInfo).map(([name, text]) => xmlTag(name, text)),
        "  </personalInfo>",
        "  <courses>",
        courseXml,
        "  </courses>",
        xmlTag("quote", data.quote),
        xmlTag("quoteAuthor", data.quoteAuthor),
        xmlTag("funnyItem", data.funnyItem),
        xmlTag("somethingToShare", data.somethingToShare),
        "</introduction>"
    ].join("\n");
}

function appendOutput(format, contents) {
    const outputNumber = generatedOutput.childElementCount + 1;
    const outputId = `generated-${format}-${outputNumber}`;
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const textarea = document.createElement("textarea");

    label.htmlFor = outputId;
    label.textContent = `${format.toUpperCase()} output:`;
    textarea.id = outputId;
    textarea.className = "generated-output-code";
    textarea.rows = 16;
    textarea.readOnly = true;
    textarea.value = contents;

    wrapper.append(label, textarea);
    generatedOutput.append(wrapper);
}

pictureUpload.addEventListener("change", () => {
    const file = pictureUpload.files[0];
    if (!file) {
        return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
        pictureData.value = reader.result;
        picturePreview.src = reader.result;
    });
    reader.readAsDataURL(file);
});

introductionForm.addEventListener("reset", () => {
    window.requestAnimationFrame(() => {
        pictureData.value = "images/me-with-drum.png";
        picturePreview.src = "images/me-with-drum.png";
        picturePreview.alt = "Current introduction picture";
    });
});

document.querySelector("#add-course").addEventListener("click", () => {
    const row = document.createElement("div");
    row.className = "course-row";
    row.dataset.courseRow = "";
    row.innerHTML = `
        <label>Department<input type="text" name="course-department" required></label>
        <label>Course Number<input type="text" name="course-number" required></label>
        <label>Course Name<input type="text" name="course-title" required></label>
        <label>Reason for Taking<textarea name="course-reason" required></textarea></label>
        <button type="button" class="remove-course">Delete Course</button>`;
    coursesContainer.append(row);
});

coursesContainer.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-course");
    if (removeButton) {
        removeButton.closest("[data-course-row]").remove();
    }
});

document.querySelector("#clear-form").addEventListener("click", () => {
    introductionForm.querySelectorAll("input, textarea").forEach((field) => {
        if (field.type !== "hidden") {
            field.value = "";
        }
    });
    pictureData.value = "";
    picturePreview.removeAttribute("src");
    [...coursesContainer.querySelectorAll("[data-course-row]")].forEach((row) => row.remove());
    document.querySelector("#add-course").click();
});

document.querySelectorAll("[data-output-format]").forEach((button) => {
    button.addEventListener("click", () => {
        const data = getIntroductionData();
        const format = button.dataset.outputFormat;
        const output = format === "html"
            ? generateHtml(data)
            : format === "json"
                ? JSON.stringify(data, null, 2)
                : generateXml(data);
        appendOutput(format, output);
    });
});

introductionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!introductionForm.checkValidity()) {
        introductionForm.reportValidity();
        return;
    }

    const data = getIntroductionData();
    const result = generateHtml(data);
    const parser = new DOMParser();
    const generatedDocument = parser.parseFromString(result, "text/html");
    const main = generatedDocument.querySelector("main");
    const existingMain = document.querySelector("main");
    const resetLink = document.createElement("p");
    const resetAnchor = document.createElement("a");
    resetAnchor.href = "introduction-form.html";
    resetAnchor.textContent = "Reset and create another introduction";
    resetLink.append(resetAnchor);
    main.append(resetLink);
    existingMain.replaceWith(main);
    const outputContainer = document.querySelector("#generated-output");
    if (outputContainer) {
        outputContainer.remove();
    }
});
