"use strict";
/* Expansion glue: advanced C++ videos + refresh home counts after data push. */
(function(){
  if(typeof CPP_VIDEOS!=="undefined"&&typeof CPP_ADVANCED_VIDEOS!=="undefined"&&CPP_VIDEOS.length<24)
    CPP_VIDEOS.push(...CPP_ADVANCED_VIDEOS);
  if(typeof renderHome==="function")renderHome();
})();
