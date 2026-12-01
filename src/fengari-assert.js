// Fengari 0.1.5 uses a no-op lua_assert in its release build.
// The string and table libraries only need this helper from lualib.
module.exports.lua_assert = function luaAssert() {};
