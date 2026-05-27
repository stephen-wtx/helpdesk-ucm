function toggleCollapse(element) {
    const content = element.querySelector('.collapse-content');
    const icon = element.querySelector('.collapse-icon');

    // Close all others for a cleaner accordion feel
    const allCollapses = document.querySelectorAll('.group[onclick="toggleCollapse(this)"]');
    allCollapses.forEach(el => {
        if (el !== element) {
            const otherContent = el.querySelector('.collapse-content');
            const otherIcon = el.querySelector('.collapse-icon');
            if (otherContent && otherContent.classList.contains('expanded')) {
                // Set explicit height to allow transition to 0
                otherContent.style.maxHeight = otherContent.scrollHeight + "px";
                
                // Force browser reflow
                void otherContent.offsetWidth;
                
                otherContent.style.maxHeight = null;
                otherContent.classList.remove('expanded');
                if (otherIcon) otherIcon.classList.remove('rotate-180');
            }
        }
    });

    if (content.classList.contains('expanded')) {
        // Set explicit height to allow transition to 0
        content.style.maxHeight = content.scrollHeight + "px";
        
        // Force browser reflow
        void content.offsetWidth;
        
        content.style.maxHeight = null;
        content.classList.remove('expanded');
        if (icon) icon.classList.remove('rotate-180');
    } else {
        content.classList.add('expanded');
        content.style.maxHeight = content.scrollHeight + "px";
        if (icon) icon.classList.add('rotate-180');
        
        // Remove fixed maxHeight after transition to allow content to resize freely
        // This prevents scroll stuttering and blocking with large content
        const transitionDuration = 500; // matches duration-500 class
        
        // Clear any existing timeout to avoid premature clearing
        if (content.dataset.collapseTimeout) {
            clearTimeout(parseInt(content.dataset.collapseTimeout));
        }
        
        const timeoutId = setTimeout(() => {
            if (content.classList.contains('expanded')) {
                content.style.maxHeight = 'none';
            }
        }, transitionDuration);
        
        content.dataset.collapseTimeout = timeoutId.toString();
    }
}