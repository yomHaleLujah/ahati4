const details = {
    essential: {
        title: "Essential AddisPay Drive",
        content: `
            <h4>Skit Strategy</h4>
            <p>One focused skit showing the "Aha!" moment of using AddisPay for a daily transaction (e.g., buying coffee or paying a bill).</p>
            <h4>What's Included:</h4>
            <ul>
                <li>1x Dedicated TikTok Video</li>
                <li>Strategic Pinning for 1 Week</li>
                <li>Focus on "Ease of Use" narrative</li>
            </ul>
        `
    },
    growth: {
        title: "Growth & Adoption Program",
        content: `
            <h4>Strategic Concept</h4>
            <p>A 3-skit series following a journey: "The Problem" (Cash issues), "The Solution" (AddisPay Discovery), and "The Lifestyle" (Regular use).</p>
            <h4>What's Included:</h4>
            <ul>
                <li>3x Dedicated TikTok Videos</li>
                <li>Link in Bio to AddisPay.et</li>
                <li>AddisPay mention in 2 additional organically trending videos</li>
                <li>Q&A in comments about app security and features</li>
            </ul>
        `
    },
    elite: {
        title: "Elite Ecosystem Ambassadorship",
        content: `
            <h4>Ambassador Strategy</h4>
            <p>We become the "Faces of AddisPay" on TikTok. Continuous, natural integration where AddisPay is part of our family's daily life.</p>
            <h4>What's Included:</h4>
            <ul>
                <li>8x High-Production TikTok Skits per month</li>
                <li>Direct recruitment of merchants/users via skits</li>
                <li>Spark Ads Whitelisting for massive reach amplification</li>
                <li>Monthly performance report on engagement and reach</li>
            </ul>
        `
    }
};

function showDetails(tier) {
    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');
    const data = details[tier];

    modalBody.innerHTML = `
        <div class="modal-body-content">
            <div class="modal-title">${data.title}</div>
            ${data.content}
            <a href="https://www.tiktok.com/@ahati4/" target="_blank" class="btn-cta" style="margin-top: 2rem; display: inline-block; font-size: 1rem; padding: 1rem 2rem;">Get Started</a>
        </div>
    `;

    modal.style.display = 'block';
}

document.querySelector('.close-modal').onclick = function () {
    document.getElementById('detailModal').style.display = 'none';
}

window.onclick = function (event) {
    const modal = document.getElementById('detailModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}
// Image Loading Effects
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        // Find the nearest container that should have the shimmer
        const container = img.closest('.phone-frame') || img.closest('.analytics-card') || img.closest('.profile-container');

        if (container) {
            container.classList.add('loading-shimmer');

            // Handle image load
            if (img.complete) {
                handleImageLoad(img, container);
            } else {
                img.addEventListener('load', () => handleImageLoad(img, container));
                img.addEventListener('error', () => {
                    container.classList.remove('loading-shimmer');
                    container.style.background = '#1a1a1a';
                });
            }
        }
    });

    function handleImageLoad(img, container) {
        container.classList.remove('loading-shimmer');
        container.classList.add('loaded');
        img.style.opacity = '1';
    }
});
