'use strict';

function namespace(ns) {
    var parts = ns.split('.');
    var parent = MyLib;

    if (parts[0] === 'MyLib') parts = parts.slice(1);
    for (var i = 0; i < parts.length; i++) {
        if (!parent[parts[i]]) parent[parts[i]] = {};
        parent = parent[parts[i]];
    }
    return parent;
}

var MyLib = {
    version: '1.0.0',
    namespace: namespace
};

namespace('utils.array');
namespace('utils.string');
namespace('dom.element');

MyLib.utils = MyLib.utils || {};
MyLib.utils.array = MyLib.utils.array || {};
MyLib.utils.array.unique = function (arr) {
    return [...new Set(arr)];
};

MyLib.utils.string.capitalize = function (str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

MyLib.dom = MyLib.dom || {};
MyLib.dom.element.create = function (tag, attrs) {
    var el = document.createElement(tag);
    for (var key in attrs) {
        if (attrs.hasOwnProperty(key)) {
            el.setAttribute(key, attrs[key]);
        }
    }
    return el;
};

module.exports = MyLib;
// update CommonJS