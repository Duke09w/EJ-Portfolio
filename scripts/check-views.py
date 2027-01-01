"""Run against a production build with Python Playwright and Chromium installed."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv("TEST_URL", "http://127.0.0.1:3000")
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"), args=["--disable-webgl"])
    page = browser.new_page(reduced_motion="reduce")
    page.set_default_timeout(12000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    def visit(route):
        assert page.goto(url+route).ok
        for width in [320, 390, 768, 1200, 1440]:
            page.set_viewport_size({"width":width, "height":850})
            assert page.evaluate("document.body.scrollWidth") <= width, (route, width)
    visit("/")
    page.wait_for_selector(".fallback")
    assert page.locator(".identity img").is_visible()
    assert "FleetLogix" not in page.inner_text(".intro")
    assert page.locator(".practice article").count()==10
    page.locator(".die").click()
    assert page.locator(".die.separated").count()==1
    page.locator(".pillars button").last.click()
    assert page.locator(".pillars a").get_attribute("href")=="/projects/pawn"
    page.locator("#skills").get_by_text("List view",exact=True).click()
    assert page.locator(".skill-group h4").count()==9
    page.locator("#skills").get_by_text("3D view",exact=True).click()
    page.get_by_text("System architecture",exact=True).click()
    page.locator(".layerbar button").nth(2).click()
    assert "/projects/phishing" in page.locator(".readout a").get_attribute("href")
    page.locator(".tools").get_by_text("Reset").click()
    assert "/projects/shield" in page.locator(".readout a").get_attribute("href")
    assert page.locator(".matrix details").count()==8
    assert page.request.get(url+"/Emmanuel-Jean.pdf").body().startswith(b"%PDF")
    links = page.locator(".focuslinks a").evaluate_all("els=>els.map(a=>a.getAttribute('href'))")
    assert len(links)==5
    for link in links:
        visit(link)
        assert page.locator(".focuslinks [aria-current]").count()==1
        assert page.locator(".cv .line").count()>=3
    visit("/lab")
    page.click("#cpu summary")
    for _ in range(3): page.click("#cpu button:first-of-type:text(\"Next instruction stage\")")
    assert "A = 7" in page.inner_text("#cpu output")
    page.locator("#cpu").get_by_text("Reset simulation").click()
    assert "A = 4" in page.inner_text("#cpu output")
    for group in ["os","home-lab","recruitment"]:
        page.locator("#"+group+" summary").click()
    page.get_by_text("Shortest first",exact=True).click()
    assert "2.67" in page.inner_text("#os output")
    page.get_by_label("Request origin").select_option(label="Internet")
    assert "Blocked" in page.inner_text("#home-lab output")
    page.get_by_text("Missing time",exact=True).click()
    page.get_by_text("Check before submission",exact=True).click()
    assert "Hold" in page.inner_text("#recruitment output")
    visit("/journal")
    assert page.locator(".journal section").count()==4
    for topic,word in [("job","role"),("collaboration","collaborate")]:
        visit("/contact?topic="+topic)
        assert word in page.locator("textarea").input_value()
    assert not errors,errors
    browser.close()
    print("Career views, journal, contact drafts and lab interactions passed")
