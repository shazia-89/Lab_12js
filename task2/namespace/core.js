const { version } = require("../../task1/modules/umd/MyLib");

(function(global) {
    'use strict';

    var MyApp = typeof MyApp === 'undefined' ? {} : MyApp;

    MyApp.namespace = function(ns) {
        var parts = ns.split('.');
        var current = MyApp;

        for (var i = 0; i < parts.length; i++) {
            if (!current[parts[i]]) {
                current[parts[i]] = {};
            }
            current = current[parts[i]];
        }

        return current;
    };

    MyApp.namespace('utils.array');
    MyApp.namespace('utils.string');
    MyApp.namespace('dom.query');
    MyApp.namespace('plugins');

    MyApp.core = {
        version: '2.0.0',
        name: 'MyApp Library'
    };

    global.MyApp = MyApp;

}) (window);