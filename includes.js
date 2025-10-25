// Direct include system that works without a server
const headerContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sikh American Historical Society</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="styles.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top" style="background-color: #000000;">
        <div class="container">
            <a class="navbar-brand fw-bold" href="index.html">
                <i class="fas fa-temple-hindu me-2"></i>
                Sikh American Historical Society
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link" href="index.html">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="about.html">About</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="mission.html">Mission</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="contact.html">Contact</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>`;

const footerContent = `    <!-- Footer -->
    <footer class="bg-dark text-white py-4">
        <div class="container">
            <div class="row">
                <div class="col-md-6">
                    <h5>Sikh American Historical Society</h5>
                    <p class="mb-0">Preserving Sikh American heritage for future generations.</p>
                </div>
                <div class="col-md-6 text-md-end">
                    <p class="mb-0">&copy; 2024 Sikh American Historical Society. All rights reserved.</p>
                </div>
            </div>
            <div class="row mt-3">
                <div class="col-12">
                    <hr class="border-secondary">
                    <p class="text-center text-muted small mb-0">
                        <strong>The Sikh American Historical Society is a 501(c)(3) tax-exempt nonprofit organization. Contributions are tax-deductible to the extent permitted by law. No goods or services were provided in exchange for this donation.</strong>
                    </p>
                </div>
            </div>
        </div>
    </footer>

</body>
</html>`;

// Function to load includes
function loadIncludes() {
    // Load header
    const headerDiv = document.querySelector('[include-html="header.html"]');
    if (headerDiv) {
        headerDiv.outerHTML = headerContent;
    }
    
    // Load footer
    const footerDiv = document.querySelector('[include-html="footer.html"]');
    if (footerDiv) {
        footerDiv.outerHTML = footerContent;
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadIncludes();
    
    // Ensure Bootstrap is loaded and navbar works
    setTimeout(() => {
        // Check if Bootstrap is available
        if (typeof bootstrap !== 'undefined') {
            console.log('Bootstrap loaded successfully');
        } else {
            console.log('Bootstrap not loaded, trying to load...');
            // Load Bootstrap if not already loaded
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js';
            script.onload = function() {
                console.log('Bootstrap loaded dynamically');
            };
            document.head.appendChild(script);
        }
    }, 200);
});
