function updateSharedComponents() {
    const navigationLinks = document.querySelectorAll("header nav a");
    const htmlValidationLink = document.getElementById("validation-link-html");
    const cssValidationLink = document.getElementById("validation-link-css");

    navigationLinks.forEach((link) => {
        const destination = new URL(link.href, window.location.href);

        if (destination.pathname === window.location.pathname) {
            link.setAttribute("aria-current", "page");
        }
    });

    if (htmlValidationLink && cssValidationLink) {
        htmlValidationLink.href = `https://validator.w3.org/nu/?doc=${encodeURIComponent(window.location.href)}`;
        cssValidationLink.href = `https://jigsaw.w3.org/css-validator/validator?uri=${encodeURIComponent(window.location.href)}`;
    }

    return navigationLinks.length > 0 && htmlValidationLink && cssValidationLink;
}

if (!updateSharedComponents()) {
    const componentObserver = new MutationObserver(() => {
        if (updateSharedComponents()) {
            componentObserver.disconnect();
        }
    });

    componentObserver.observe(document.body, { childList: true, subtree: true });
}
