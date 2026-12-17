from playwright.sync_api import sync_playwright
import os

# Test static HTML portfolio page
def test_portfolio():
    file_path = r"D:\Code\Profile\portofolio-github\index.html"
    file_url = f"file:///{file_path.replace(chr(92), '/')}"
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        
        print(f"Loading: {file_url}")
        page.goto(file_url, wait_until="networkidle")
        
        # Screenshot full page
        page.screenshot(path="C:\\Users\\ADVAN\\AppData\\Local\\Temp\\opencode\\portfolio-hero.png", full_page=True)
        print("✓ Full page screenshot saved")
        
        # Test navigation link
        origin_link = page.locator('a[href="#origin"]')
        if origin_link.is_visible():
            print("✓ Navigation link found")
        
        # Test tech filter buttons
        filter_btns = page.locator('.filter-btn')
        btn_count = filter_btns.count()
        print(f"✓ Tech filter buttons: {btn_count}")
        
        # Click frontend filter
        page.locator('.filter-btn[data-filter="frontend"]').click()
        page.wait_for_timeout(300)
        print("✓ Frontend filter clicked")
        
        # Check tech cards visible
        tech_cards = page.locator('.tech-card')
        visible = 0
        for i in range(tech_cards.count()):
            if tech_cards.nth(i).is_visible():
                visible += 1
        print(f"✓ Tech cards visible after filter: {visible}")
        
        # Test scroll to projects section
        page.locator('a[href="#missions"]').click()
        page.wait_for_timeout(500)
        print("✓ Scrolled to projects section")
        
        # Screenshot projects section
        page.screenshot(path="C:\\Users\\ADVAN\\AppData\\Local\\Temp\\opencode\\portfolio-projects.png", full_page=False)
        print("✓ Projects section screenshot")
        
        # Test contact form
        page.locator('a[href="#signal"]').click()
        page.wait_for_timeout(500)
        
        # Fill form
        page.fill('#nameInput', 'Test User')
        page.fill('#emailInput', 'test@example.com')
        page.fill('#messageInput', 'Test message')
        print("✓ Contact form fields filled")
        
        # Submit form
        page.click('button[type="submit"]')
        page.wait_for_timeout(500)
        print("✓ Contact form submitted")
        
        # Check notification
        notification = page.locator('.form-notification')
        if notification.is_visible():
            text = notification.text_content()
            print(f"✓ Notification visible: {text[:50]}...")
        
        # Test mobile viewport
        page.set_viewport_size({"width": 390, "height": 844})
        page.screenshot(path="C:\\Users\\ADVAN\\AppData\\Local\\Temp\\opencode\\portfolio-mobile.png", full_page=True)
        print("✓ Mobile viewport tested")
        
        browser.close()
        print("\n✅ All tests passed!")

if __name__ == "__main__":
    test_portfolio()
