import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
T=[float(x) for x in sys.argv[1].split(',')]
ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=b.new_page(viewport={'width':1920,'height':1080})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto((Path(__file__).resolve().parent/'check.html').as_uri()); pg.wait_for_timeout(400)
    for t in T:
        pg.evaluate(f'seek({t})'); pg.locator('canvas').screenshot(path='_c.png')
        im=Image.open('_c.png').convert('RGB').resize((640,360)); ImageDraw.Draw(im).text((8,8),f'{t}s',fill=(255,255,0)); ims.append(im)
    b.close(); print('errors:',errs)
cols=4; rows=(len(ims)+cols-1)//cols
sh=Image.new('RGB',(645*cols,365*rows),(40,40,40))
for i,im in enumerate(ims): sh.paste(im,(5+(i%cols)*645,5+(i//cols)*365))
sh.save(sys.argv[2] if len(sys.argv)>2 else 'check.png')
