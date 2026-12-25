from pathlib import Path
import re, json, base64, sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
index = (ROOT / 'index.html').read_text(encoding='utf-8')
tailwind = (ROOT / 'tailwind.css').read_text(encoding='utf-8')
patriots = (ROOT / 'assets/css/patriots.css').read_text(encoding='utf-8')
app = (ROOT / 'assets/js/site-app.js').read_text(encoding='utf-8')
shell = (ROOT / 'assets/js/site-shell.js').read_text(encoding='utf-8')

# Use the production HTML and CSS, embedding local styles so this review render
# can be produced without a public server or external asset requests.
index = re.sub(r'<link[^>]+href="/tailwind\.css"[^>]*>', '<style>' + tailwind + '</style>', index)
index = re.sub(r'<link[^>]+href="/assets/css/patriots\.css"[^>]*>', '<style>' + patriots + '</style>', index)
index = re.sub(r'<link[^>]+fonts\.googleapis\.com[^>]*>', '', index)
index = re.sub(r'<script[^>]+src="/assets/js/site-app\.js"[^>]*></script>', '', index)
index = re.sub(r'<script[^>]+src="/assets/js/site-shell\.js"[^>]*></script>', '', index)
# Set a base URL for canonical relative asset paths when a page element refers to them.
if '<head>' in index:
    index = index.replace('<head>', '<head><base href="https://schenectadywrestling.com/">', 1)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-dev-shm-usage'])
    page = browser.new_page(viewport={"width": 1440, "height": 1050}, device_scale_factor=1)
    page_errors=[]
    console_errors=[]
    page.on('pageerror', lambda e: page_errors.append(str(e)))
    page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
    page.set_content(index, wait_until='domcontentloaded', timeout=30000)
    page.add_script_tag(content=app)
    page.add_script_tag(content=shell)
    page.wait_for_timeout(1600)

    # capture landing/scoreboard homepage
    page.screenshot(path='/mnt/data/schenectady_v90_homepage_top.png', full_page=False)
    page.screenshot(path='/mnt/data/schenectady_v90_homepage.png', full_page=True)

    # Switch to the live rendered roster tab using the site's own tab controller.
    page.evaluate("() => { if (typeof switchTab === 'function') switchTab('varsity'); }")
    page.wait_for_timeout(900)
    page.screenshot(path='/mnt/data/schenectady_v90_boys_roster_top.png', full_page=False)
    page.screenshot(path='/mnt/data/schenectady_v90_boys_roster.png', full_page=True)
    boys_text = page.locator('body').inner_text()
    boys_rows = page.locator('#varsity-roster-body tr').count()

    page.evaluate("() => { if (typeof switchTab === 'function') switchTab('offseason'); }")
    page.wait_for_timeout(400)
    offseason_visible = page.locator('#tab-offseason').is_visible()
    offseason_text = page.locator('#tab-offseason').inner_text()
    page.screenshot(path='/mnt/data/schenectady_v101_offseason.png', full_page=False)

    page.evaluate("() => { if (typeof switchTab === 'function') switchTab('girls'); }")
    page.wait_for_timeout(900)
    page.screenshot(path='/mnt/data/schenectady_v90_girls_roster_top.png', full_page=False)
    page.screenshot(path='/mnt/data/schenectady_v90_girls_roster.png', full_page=True)
    girls_text = page.locator('body').inner_text()
    girls_rows = page.locator('#girls-roster-grid tr').count()

    # Validate some displayed current-season records in the rendered tables.
    all_text = boys_text + '\n' + girls_text
    checks = {
        'Kelvin current record': '2026–27: 8-3' in boys_text or '2026-27: 8-3' in boys_text,
        'Ja’son current record': '2026–27: 7-4' in boys_text or '2026-27: 7-4' in boys_text,
        'Amy current record': '2026–27: 9-0' in girls_text or '2026-27: 9-0' in girls_text,
        'Davia current record': '2026–27: 8-1' in girls_text or '2026-27: 8-1' in girls_text,
        'latest Amsterdam headline': 'Amsterdam' in page.locator('body').inner_text(),
    }
    print(json.dumps({
      'title': page.title(),
      'pageErrors': page_errors,
      'consoleErrors': console_errors[:12],
      'boysRosterRows': boys_rows,
      'girlsRosterRows': girls_rows,
      'offseasonPanelVisible': offseason_visible,
      'offseasonPanelHasTitle': 'Off-Season Performance Center' in offseason_text,
      'displayChecks': checks,
      'screenshots': [
        '/mnt/data/schenectady_v90_homepage_top.png',
        '/mnt/data/schenectady_v90_boys_roster_top.png',
        '/mnt/data/schenectady_v90_girls_roster_top.png',
        '/mnt/data/schenectady_v101_offseason.png'
      ]
    }, indent=2))
    browser.close()
