// Auto-updates are permanently disabled in this modded build.
function findUpdate() {
  return undefined;
}
function verifyManifest() {}
class Updates {
  constructor({ app } = {}) {
    this.current = app?.getVersion?.() || "0.0.0";
    this.status = { phase: "idle" };
    this.enabled = false;
    this.later = true;
  }
  schedule() {}
  publish() {}
  async scan() {}
  async install() {}
  shouldTell() {
    return false;
  }
  async latest() {
    return undefined;
  }
  async confirm() {
    return false;
  }
  async check() {}
  async failure() {}
  async download() {}
}
module.exports = { findUpdate, verifyManifest, Updates };
