document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('analyze-form');
    const fileInput = document.getElementById('pdf_files');
    const fileNameDisplay = document.getElementById('file-name-display');
    const fileWarning = document.getElementById('file-count-warning');
    const submitBtn = document.getElementById('submit-btn');
    const uploadSection = document.getElementById('upload-section');
    const loaderContainer = document.getElementById('loader-container');
    const loaderStatus = document.getElementById('loader-text-status');
    const resultsContainer = document.getElementById('results-container');
    const dropZone = document.getElementById('drop-zone');

    // CSRF Token
    const getCookie = (name) => {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    };
    const csrftoken = getCookie('csrftoken');

    // Drag & Drop visual feedback
    ['dragenter', 'dragover'].forEach(evt => {
        dropZone.addEventListener(evt, (e) => {
   












































































































































































































                    </div>
                </div>`;
        }

        // Chapter Strategy
        if (insights.chapter_wise_strategy && insights.chapter_wise_strategy.length > 0) {
            html += `
                <div class="section-card">
                    <div class="section-title">
                        <div class="section-icon icon-strategy">📚</div>
                        Chapter-wise Study Strategy
                    </div>`;
            
            insights.chapter_wise_strategy.forEach(chap => {
                const pLevel = (chap.priority_level || 'medium').toLowerCase();
                const pClass = pLevel === 'high' ? 'priority-high' : 'priority-medium';
                html += `
                    <div class="chapter-item">
                        <div class="chapter-head">
                            <span class="chapter-name">${chap.chapter_name || 'N/A'}</span>
                            <span class="priority-tag ${pClass}">${chap.priority_level || 'Medium'} Priority</span>
                        </div>
                        <div class="chapter-tip">${chap.study_tip || 'Focus on conceptual understanding.'}</div>
                    </div>`;
            });
            html += `</div>`;
        }
        
        // Restart Button
        html += `
            <button class="btn-secondary" onclick="location.reload()">
                ↻ Analyze New Papers
            </button>
        `;

        resultsContainer.innerHTML = html;
        resultsContainer.style.display = 'block';

        // Scroll to results
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
});
