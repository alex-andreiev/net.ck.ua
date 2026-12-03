# net.ck.ua

## Search Console

GitHub Pages builds the Jekyll site from `docs/`. The sitemap lists the
public pages using the default layout and their canonical URLs. The legacy
privacy redirect and Google's ownership verification file stay outside the
sitemap. The generated robots.txt advertises the sitemap location.

After deployment, verify that `https://net.ck.ua/sitemap.xml` returns HTTP
200 and valid XML, and that each listed page returns HTTP 200 with a matching
canonical URL. Submit the sitemap to the `https://net.ck.ua/` Search Console
property and check its processing status.
