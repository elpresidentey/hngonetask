// Simple test suite for the profile card component
describe('Profile Card', () => {
  beforeAll(() => {
    document.body.innerHTML = `
      <div id="test-container">
        <!-- Content from index.html will be loaded here -->
      </div>
    `;
    // Load the component HTML
    return fetch('index.html')
      .then(response => response.text())
      .then(html => {
        document.getElementById('test-container').innerHTML = html;
        // Load and execute the script
        return import('../script.js');
      });
  });

  it('should display the profile name', () => {
    const nameElement = document.querySelector('[data-testid="test-user-name"]');
    expect(nameElement).not.toBeNull();
    expect(nameElement.textContent.trim()).not.toBe('');
  });

  it('should display the current time in milliseconds', () => {
    const timeElement = document.querySelector('[data-testid="test-user-time"]');
    expect(timeElement).not.toBeNull();
    const timestamp = parseInt(timeElement.textContent, 10);
    expect(timestamp).toBeGreaterThan(0);
    expect(timestamp).toBeLessThanOrEqual(Date.now());
  });

  it('should have a valid avatar image', () => {
    const avatar = document.querySelector('[data-testid="test-user-avatar"] img');
    expect(avatar).not.toBeNull();
    expect(avatar.alt).toBeTruthy();
    expect(avatar.src).toMatch(/\.(jpg|jpeg|png|gif)$/i);
  });

  it('should have social links', () => {
    const socialLinks = document.querySelectorAll('[data-testid^="test-user-social-"]');
    expect(socialLinks.length).toBeGreaterThan(0);
    socialLinks.forEach(link => {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });
});
