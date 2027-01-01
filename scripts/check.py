"""Run against the production server with Python Playwright and Chromium installed."""
from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'app/portfolio.json').read_text())
url=os.getenv('TEST_URL','http://127.0.0.1:3000')
with sync_playwright() as p:
 for gpu in [False,True]:
  b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader' if gpu else '--disable-webgl'])
  t=b.new_page(viewport={'width':1280,'height':850},reduced_motion='reduce')
  t.set_default_timeout(12000)
  errors=[]
  t.on('pageerror',lambda e: errors.append(str(e)))
  t.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
  t.on('console',lambda m: errors.append(m.text[:160]) if m.type=='error' else None)
  def go(route):
   assert t.goto(url+route,wait_until='domcontentloaded').ok
  go('/')
  t.wait_for_selector('canvas' if gpu else '.fallback')
  print('WebGL',gpu,'DOM ms',t.evaluate('performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd'),flush=True)
  if not gpu:
   for w in [320,390,768,1024,1280]:
    t.set_viewport_size({'width':w,'height':850})
    assert t.evaluate('document.body.scrollWidth')<=w,(w,t.evaluate('document.body.scrollWidth'))
   go("/projects");t.wait_for_timeout(500)
   t.get_by_text('All projects',exact=True).click()
   assert t.locator('.card').count()==len(data['projects'])
   t.fill('[aria-label="Search projects"]','shield smart')
   assert t.locator('.card').count()==1
   t.fill('[aria-label="Search projects"]','')
   for key,value in [('Technology','ESP32'),('Status','Prototype demonstrated'),('Category','Hardware')]:
    t.select_option('[aria-label="'+key+'"]',value)
   assert t.locator('.card').count()==1
   go("/");t.wait_for_selector(".fallback")
   t.click('.mode');t.wait_for_selector('.pro')
   t.click('.mode');t.click('[aria-label="Open terminal"]')
   t.fill('#cmd','help');t.keyboard.press('Enter');assert 'github' in t.inner_text('dialog pre')
   t.keyboard.press('Escape')
   assert t.evaluate("getComputedStyle(document.body).colorScheme")=="dark"
   t.click('[aria-label="Toggle color theme"]');t.wait_for_selector('body.light')
   t.evaluate("localStorage.setItem('ej-theme','light')")
   t.reload();t.wait_for_selector("body.dark")
   t.click('[aria-label="Toggle color theme"]');t.wait_for_selector("body.light")
   t.click('[aria-label="Toggle color theme"]');t.wait_for_selector("body:not(.light)")
   t.set_viewport_size({'width':390,'height':844})
   t.click('.menu');t.click('nav a[href="/#capabilities"]')
   t.wait_for_url('**/#capabilities')
   for item in data['projects']:
    go('/projects/'+item['id'])
    assert t.inner_text('h1')==item['title']
    assert item['summary'] in t.inner_text('main')
    assert item['contribution'] in t.inner_text('main')
    assert item['example'] in t.inner_text('main')
    assert t.evaluate('document.body.scrollWidth')<=390,item['id']
   print('project pages ok',flush=True)
   go('/projects/comparator')
   t.wait_for_timeout(350)
   t.locator('input[type=range]').first.press('End')
   t.locator("output").filter(has_text="A > B").wait_for()
   go('/contact');t.fill('textarea','Test draft');t.click('form button');t.wait_for_selector('form p:not(:empty)')
  else:
   t.locator(".assembly canvas").click()
   t.get_by_text('Assemble',exact=True).wait_for()
   t.locator('#skills .world').scroll_into_view_if_needed()
   t.wait_for_selector('#skills canvas')
   t.fill('[aria-label="Search skills"]','GPIO')
   t.locator('#skills .skill-group button').first.click()
   assert 'SHIELD' in t.inner_text('#skills .skill-layout article')
  go('/projects/shield')
  if gpu:
   t.wait_for_selector('canvas')
   t.click('button:text-is("Explode")')
   t.locator('canvas').scroll_into_view_if_needed()
   t.wait_for_timeout(700)
   t.screenshot(path='/tmp/ej-shield.png')
   t.click('button:text-is("Architecture")')
  t.click('button:text-is("Simulate motion")')
  for _ in range(4):t.click('button:text-is("Next step")')
  assert 'Dashboard' in t.inner_text('output')
  print('issues',errors,flush=True)
  assert not errors
  b.close()
