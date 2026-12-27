// @description Crimson moon animated shader over Discord (Android 13+)
// @version 0.1.1
// @author me
// @permissions native
// @platform android-arm64

if (phoenix.native) {
  phoenix.native
    .load("https://github.com/justcatonatomicbomb-dotcom/discord-shader/releases/download/v1/libshaderbg.so", "1f21178e8fc6c0d2baed7c87de2f5bbddbeceff59700db7053c785101c3a317d")
    .catch((error) => phoenix.ui.toast("Shader: " + error));
}
