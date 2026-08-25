function toggleCollapse(element) {
    const content = element.querySelector('.collapse-content');
    const icon = element.querySelector('.collapse-icon');

    // Close all others for a cleaner accordion feel
    const allCollapses = document.querySelectorAll('.group[onclick*="toggleCollapse"]');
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
        
        const transitionDuration = 500; // matches duration-500 class
        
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

function openCollapse(groupElement) {
    if (!groupElement) return;
    const content = groupElement.querySelector('.collapse-content');
    const icon = groupElement.querySelector('.collapse-icon');
    if (!content) return;

    // Close all others for a cleaner accordion feel
    const allCollapses = document.querySelectorAll('.group[onclick*="toggleCollapse"]');
    allCollapses.forEach(el => {
        if (el !== groupElement) {
            const otherContent = el.querySelector('.collapse-content');
            const otherIcon = el.querySelector('.collapse-icon');
            if (otherContent && otherContent.classList.contains('expanded')) {
                otherContent.style.maxHeight = otherContent.scrollHeight + "px";
                void otherContent.offsetWidth;
                otherContent.style.maxHeight = null;
                otherContent.classList.remove('expanded');
                if (otherIcon) otherIcon.classList.remove('rotate-180');
            }
        }
    });

    if (!content.classList.contains('expanded')) {
        content.classList.add('expanded');
        content.style.maxHeight = content.scrollHeight + "px";
        if (icon) icon.classList.add('rotate-180');
        
        const transitionDuration = 500;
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

function handleHashNavigation() {
    const rawHash = window.location.hash;
    if (!rawHash || rawHash.length <= 1) return;
    const targetId = decodeURIComponent(rawHash.slice(1));
    const target = document.getElementById(targetId);
    if (!target) return;

    // Expand accordion if target is inside one or is an accordion header/group
    const parentGroup = target.closest('.group[onclick*="toggleCollapse"]') || (target.matches('.group[onclick*="toggleCollapse"]') ? target : null);
    if (parentGroup) {
        openCollapse(parentGroup);
    }

    // Determine visual element to highlight
    let highlightEl = target;
    if (target.tagName && target.tagName.toLowerCase() === 'h3' && target.closest('.group')) {
        highlightEl = target.closest('.group');
    } else if (target.closest('.rounded-xl, .rounded-2xl')) {
        highlightEl = target.closest('.rounded-xl, .rounded-2xl') || target;
    }

    // Determine section color
    const sectionColor = target.dataset.highlightColor 
        || target.closest('[data-highlight-color]')?.dataset.highlightColor 
        || document.querySelector('[data-highlight-color]')?.dataset.highlightColor 
        || '#3b82f6';

    // Delay slightly to allow collapse animation/layout to settle for precise scroll position
    setTimeout(() => {
        const header = document.querySelector('header');
        const headerOffset = header ? header.getBoundingClientRect().height : 70;
        const targetRect = target.getBoundingClientRect();
        const elementPosition = targetRect.top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerOffset - 24);

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });

        highlightEl.style.setProperty('--search-highlight-color', sectionColor);
        highlightEl.style.setProperty('--highlight-color', sectionColor);
        highlightEl.classList.remove('search-highlight', 'hash-highlight');
        void highlightEl.offsetWidth; // Force browser reflow
        highlightEl.classList.add('search-highlight');

        setTimeout(() => {
            highlightEl.classList.remove('search-highlight', 'hash-highlight');
        }, 2200);
    }, 120);
}

document.addEventListener('DOMContentLoaded', handleHashNavigation);
window.addEventListener('hashchange', handleHashNavigation);