(function() {
  'use strict';

  MyApp.namespace('plugins.storage');

  MyApp.plugins = MyApp.plugins || {};
  MyApp.plugins.storage = MyApp.plugins.storage || {};

  MyApp.plugins.storage.local = {
    set: function(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    },

    get: function(key) {
      return JSON.parse(localStorage.getItem(key));
    }
  };

  MyApp.plugins.register = function(namespace, plugin) {
    var parts = namespace.split('.');
    var current = MyApp;

    for (var i = 0; i < parts.length; i++) {
      if (!current[parts[i]]) {
        current[parts[i]] = {};
      }
      current = current[parts[i]];
    }

    Object.assign(current, plugin);
  };

})();