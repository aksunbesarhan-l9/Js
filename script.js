const title = document.getElementById('title');


function updateTextSize() {
    if (window.innerWidth > 800) {
        title.classList.remove('small-text');
        title.classList.add('large-text');
    } else {
        title.classList.remove('large-text');
        title.classList.add('small-text');
    }
}


updateTextSize();


window.addEventListener('resize', updateTextSize);

function supportsLocalStorage() {
  try {
    var testKey = '__ls_test__';
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch (e) {
 
    return false;
  }
}

(function checkLocalStorageAndNotify() {
  var notice = document.getElementById('localStorageNotice');
  if (!supportsLocalStorage()) {
  
    notice.style.display = 'block';

  } else {

    try {
      localStorage.setItem('demo-last-visit', new Date().toISOString());
    } catch (e) {
   
    }
  }
})();


function lazyLoadInit() {
  var lazyImages = [].slice.call(document.querySelectorAll('img.lazy'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          loadImage(img);
          observer.unobserve(img);
        }
      });
    }, {
      root: null,
      rootMargin: '200px', 
      threshold: 0.01
    });

    lazyImages.forEach(function(img) {
      io.observe(img);
    });
  } else {

    var active = false;

    var lazyLoadFallback = function() {
      if (active) return;
      active = true;
      setTimeout(function() {
        lazyImages = lazyImages.filter(function(img) {
          if (isInViewport(img, 200)) {
            loadImage(img);
            return false;
          }
          return true;
        });

        if (lazyImages.length === 0) {
          document.removeEventListener('scroll', lazyLoadFallback);
          window.removeEventListener('resize', lazyLoadFallback);
          window.removeEventListener('orientationchange', lazyLoadFallback);
        }
        active = false;
      }, 200); 
    };

    document.addEventListener('scroll', lazyLoadFallback);
    window.addEventListener('resize', lazyLoadFallback);
    window.addEventListener('orientationchange', lazyLoadFallback);
  
    lazyLoadFallback();
  }
}

function loadImage(img) {
  if (!img) return;
  var src = img.getAttribute('data-src');
  if (!src) return;

  img.src = src;
  img.classList.remove('lazy');

  img.addEventListener('error', function() {
    img.alt = 'Сурет жүктелмеді';
  }, { once: true });
}

function isInViewport(el, margin) {
  margin = margin || 0;
  var rect = el.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) + margin &&
    rect.left <= (window.innerWidth || document.documentElement.clientWidth) + margin &&
    rect.bottom >= -margin &&
    rect.right >= -margin
  );
}


if (document.readyState === 'complete' || document.readyState === 'interactive') {
  lazyLoadInit();
} else {
  document.addEventListener('DOMContentLoaded', lazyLoadInit);
}