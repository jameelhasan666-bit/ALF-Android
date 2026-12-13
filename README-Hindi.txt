# ALF Android App – A.M KIRANA STORE

Yeh Android Studio project hai. Ismein shop ka web-store HTML app ke andar local asset ke roop mein load hota hai.
WhatsApp aur UPI links phone ke bahari apps mein khulne ki koshish karte hain.

## APK abhi kyun nahi diya gaya?
Is working environment mein Android SDK aur Gradle installed nahi hain, isliye APK ko yahin compile/test karna mumkin nahi hua. Yeh source project hai, compiled APK nahi.

## APK banane ka sabse aasan tareeqa (GitHub Actions)
1. GitHub par naya repository banayein, naam `ALF-Android` rakhein.
2. Is folder ke andar ki files repository ke root mein upload karein (including `.github` folder).
3. GitHub repository mein Actions tab kholein.
4. `Build ALF APK` workflow select karke `Run workflow` dabayein.
5. Build poora hone par run page ke Artifacts section se `ALF-debug-apk` download karein.
6. ZIP extract karke `app-debug.apk` Android phone par install karein. Phone prompt aaye to browser/file manager ko "Install unknown apps" permission deni hogi.

## Android Studio option
Android Studio mein yeh folder open karein, JDK 17 aur Android SDK 35 install karein, Gradle sync karein, phir Build > Build APK(s) select karein.

Note: APK debug build hogi. Play Store ke liye alag signed release build chahiye.
