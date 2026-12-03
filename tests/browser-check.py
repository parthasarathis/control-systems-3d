"""Browser smoke tests and screenshots for the published course source.
Run locally: pip install playwright; playwright install chromium; python tests/browser-check.py
Screenshots are real Chromium renders of the checked-out source served locally.
"""
from pathlib import Path
import http.server, threading, functools, re, os
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/"screenshots"
OUT.mkdir(exist_ok=True)
handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT))
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    browser=p.chromium.launch(args=["--no-sandbox","--enable-unsafe-swiftshader"])
    desktop=browser.new_context(viewport={"width":1440,"height":1000},device_scale_factor=1)
    page=desktop.new_page()
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(base+"index.html",wait_until="domcontentloaded")
    page.locator(".topic").first.wait_for()
    assert page.locator(".topic").count()==40
    assert page.locator(".topic[data-status=available]").count()>=3
    links=page.locator(".topic[data-status=available] .topic-actions a.primary").evaluate_all("(els)=>els.map(e=>e.getAttribute('href'))")
    page.locator("#availability").select_option("available")
    assert page.locator(".topic:visible").count()==len(links)
    page.locator("#query").fill("temperature")
    assert page.locator(".topic[data-id='1.3']").is_visible()
    page.locator("#query").fill("")
    page.locator("#availability").select_option("all")
    page.screenshot(path=str(OUT/"course-home.png"),full_page=False,animations="disabled")
    for link in links:
        response=page.goto(base+link.lstrip("./"),wait_until="domcontentloaded")
        assert response and response.ok,link
        assert page.locator("h1").is_visible(),link
        # Wait for optional Three.js and KaTeX initialization or fallback.
        page.wait_for_timeout(2500)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),link+" desktop overflow"
        assert page.locator("#math-lab").count()==1,link+" missing math lab"
        slug=Path(link).stem
        # Published lessons new to the standard must have a working guide, not just an anchor list.
        # The three original master lessons have their own maintained guide implementations.
        if slug not in ("motor","water-tank","temperature"):
            assert page.locator("#steps button").count()>=5,link+" missing guided stages"
            assert page.locator("#next").count()==1,link+" missing Complete & Continue"
            assert page.locator("#response, #results").count()>=1,link+" missing a separate response/results panel"
        if slug in ("electrical","mechanical","electromechanical","analogies"):
            assert page.locator("#steps button").count()==10
            assert page.locator("#response #plot").count()==1
            assert page.locator("#prev").is_disabled()
            page.locator("#next").click()
            page.reload(wait_until="domcontentloaded")
            assert page.locator("#progressText").inner_text()=="1 / 10 stages completed"
            assert page.locator("#stageMeta").text_content().strip()=="Stage 2 / 10"
            page.locator("#prev").click()
            page.locator("#learn").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/(slug+"-guided-format.png")),full_page=False,animations="disabled")
        if slug=="temperature":
            assert page.locator("#title").inner_text()=="The oven problem"
            assert page.locator("#steps button").count()==10
            page.locator("#quiz input").nth(1).check()
            page.locator("#check").click()
            assert "Correct" in page.locator("#answer").inner_text()
            page.locator("#next").click()
            page.locator("#reveal").click()
            assert page.locator("#equations .eq").count()==2
            page.locator("#door").click()
            assert page.locator("#param-door").input_value()=="2"
            page.wait_for_timeout(1500)
            assert float(page.locator("#readO").inner_text().split()[0])<80
            page.locator("#tfChoice").select_option("plant")
            assert "Stable" in page.locator("#poles").inner_text()
            page.locator("#reset").click()
            assert page.locator("#param-door").input_value()=="1"
            with page.expect_download() as download:
                page.locator("#csv").click()
            assert download.value.suggested_filename=="thermal-response.csv"
            page.locator("#steps button").nth(3).click()
            page.locator("#all").click()
            page.locator("#door").click()
            page.wait_for_timeout(2200)
            page.screenshot(path=str(OUT/"temperature-experiment.png"),full_page=True,animations="disabled")
            page.locator("#math-lab").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/"temperature-math.png"),full_page=False,animations="disabled")
        elif slug=="challenge":
            assert page.locator("#steps button").count()==10
            assert page.locator("#prev").is_disabled()
            page.locator("#next").click()
            assert page.locator("#progressText").inner_text()=="1 / 10 stages completed"
            page.reload(wait_until="domcontentloaded")
            assert page.locator("#stageTitle").inner_text()=="Identify the plant"
            assert page.locator("#progressText").inner_text()=="1 / 10 stages completed"
            page.locator("#steps button").first.click()
            page.locator("#learn").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/"challenge-guided-format.png"),full_page=False,animations="disabled")
            page.locator("#scrub").fill("400")
            assert abs(float(page.locator("#openReading").inner_text().split()[0])-4)<.02
            assert abs(float(page.locator("#selectedReading").inner_text().split()[0])-5)<.02
            page.locator("#response").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/"challenge-response.png"),full_page=False,animations="disabled")
            page.locator("#mode").select_option("P")
            assert page.locator("#ki").is_disabled()
            page.locator("#scrub").fill("400")
            assert abs(float(page.locator("#selectedReading").inner_text().split()[0])-2)<.02
            page.locator("#plant").select_option("tank")
            assert page.locator("#openReading").inner_text().endswith(" m")
            page.locator("#plant").select_option("heater")
            assert page.locator("#selectedReading").inner_text().endswith(" K")
            page.locator("#reset").click()
            assert page.locator("#plant").input_value()=="motor"
            assert page.locator("#mode").input_value()=="PI"
            assert page.locator("#scrub").input_value()=="0"
            page.locator("#play").click()
            page.wait_for_function("Number(document.querySelector('#scrub').value)>3")
            page.locator("#pause").click()
            stopped=page.locator("#scrub").input_value()
            page.wait_for_timeout(200)
            assert page.locator("#scrub").input_value()==stopped
            with page.expect_download() as download:
                page.locator("#csv").click()
            assert download.value.suggested_filename=="challenge.csv"
            assert Path(download.value.path()).read_text().startswith("time,output,input,reference,disturbance")
        elif slug=="laplace":
            assert page.locator("#steps button").count()==10
            page.locator("#next").click()
            page.reload(wait_until="domcontentloaded")
            assert page.locator("#progressText").inner_text()=="1 / 10 stages completed"
            assert page.locator("#stageTitle").inner_text()=="Predict the charged response"
            page.locator("#learn").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/"laplace-guided.png"), full_page=False, animations="disabled")
            assert "0.816 V actual" in page.locator("#reading").inner_text()
            page.locator("#initial").fill("0")
            assert "0.632 V actual" in page.locator("#reading").inner_text()
            page.locator("#mode").select_option("sine")
            assert "s²" in page.locator("#pair").inner_text()
            assert page.locator("#rc-only").is_hidden()
            with page.expect_download() as download:
                page.locator("#export").click()
            assert download.value.suggested_filename=="laplace-sine.csv"
            assert Path(download.value.path()).read_text().startswith("time_s,signal_amplitude")
            page.locator("#mode").select_option("rc")
            page.locator("#initial").fill("0.5")
            page.locator("#plot").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/"laplace-experiment.png"),full_page=False,animations="disabled")
        elif slug=="electrical":
            assert page.locator("#result").inner_text().startswith("Final sampled voltage:")
            for kind in ("RC","RL","RLC"):
                page.locator("#type").select_option(kind)
                assert page.locator("#plot polyline").count()==1
                assert page.locator("#l").is_disabled()==(kind=="RC")
                assert page.locator("#c").is_disabled()==(kind=="RL")
            page.locator("#closed").check()
            assert page.locator("#k").is_enabled()
            page.locator("#d").fill("1")
            assert "predicted steady state: 3.6667 V" in page.locator("#result").inner_text()
            with page.expect_download() as download:
                page.locator("#csv").click()
            assert download.value.suggested_filename=="electrical.csv"
            assert Path(download.value.path()).read_text().startswith("time_s,output_V")
            page.locator("#quiz button").first.click()
            assert "1/3" in page.locator("#progress").inner_text()
            page.reload(wait_until="domcontentloaded")
            assert "1/3" in page.locator("#progress").inner_text()
            page.locator("#type").select_option("RLC")
            page.locator("#closed").check()
            page.locator("#plot").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/"electrical-experiment.png"),full_page=False,animations="disabled")
            page.locator("#math-lab details").evaluate_all("(els)=>els.forEach(e=>e.open=true)")
            page.locator("#math-lab").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT/"electrical-math.png"),full_page=False,animations="disabled")
            page.goto(base+"index.html",wait_until="domcontentloaded")
            assert "1/3" in page.locator('[data-progress="1.4"]').inner_text()
        else:
            page.screenshot(path=str(OUT/(slug+".png")),full_page=False,animations="disabled")
        assert not errors,errors
        mobile=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=1)
        mp=mobile.new_page()
        mp.goto(base+link.lstrip("./"),wait_until="domcontentloaded")
        mp.wait_for_timeout(1000)
        assert mp.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),link+" mobile overflow"
        mp.screenshot(path=str(OUT/(slug+"-mobile.png")),full_page=False,animations="disabled")
        if slug=="challenge":
            mp.locator("#experiment").scroll_into_view_if_needed()
            mp.screenshot(path=str(OUT/"challenge-experiment-mobile.png"),full_page=False,animations="disabled")
        mobile.close()
    desktop.close()
    browser.close()
server.shutdown()
print("Browser checks completed; actual rendered screenshots saved in screenshots/.")
