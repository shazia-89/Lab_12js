const { utils } = require("../../task1/modules/umd/MyLib");

(function(){
    'use strict';

    MyApp.namespace('utils.array');
    MyApp.namespace('utils.string');

    MyApp.utils.array.unique = function(arr) {
        return [...new Set(arr)];
    };
    MyApp.utils.array.chunk = function(arr, size) {
        var result = [];
        for (var i = 0; i < arr.length; i += size) {
            result.push(arr.slice(i, i + size));
        }
        return result;
    };

    MyApp.utils.string.capitalize = function(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    };

    MyApp.utils.string.slugify = function(str) {
        return str.toLowerCase().replace(/\s+/g, '-');
    };
})();