(function(root, factory) {

    if (typeof define === 'function' && define.amd) {
        define(['jquery', 'underscore'], factory);

    } else if (typeof module === 'object' && module.exports) {
        module.exports = factory(require('jquery'), require('underscore'));

    } else {
        root.MyLib = factory(root.jQuery, root._);
    }
}(this, function($, _) {

    'use strict';

    var MyLib = {};

    MyLib.namespace =  function(ns) {
        var parts = ns.split('.');
        var parent = MyLib;

        for (var i = 0; i < parts.length; i++) {
            if (!parent[parts[i]]) {
                parent[parts[i]] = {};
            }
            parent = parent[parts[i]];
        }

        return parent;
    };

    MyLib.namespace('utils.array');
    MyLib.namespace('utils.string');

    MyLib.utils = MyLib.utils || {};
    MyLib.utils.array = MyLib.utils.array || {};
    MyLib.utils.string = MyLib.utils.string || {};

    MyLib.utils.array.unique = function(arr) {
        return [...new Set(arr)];
    };

    MyLib.utils.string.capitalize = function(str) {
        return str.charAt(0).toUppercase() +str.slice(1);
    };

    MyLib.version = ' 1.0.0';

    return MyLib;

}));
// update UMD