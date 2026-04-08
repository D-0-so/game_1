#include <iostream>
#include <string>
#include <vector>
#include <thread>
#include <chrono>
#include <random>

using namespace std;

class HeartCode {
private:
    string name;
    vector<string> loveMessages = {
        "💖 Чи бол миний амьдралын хамгийн гоё код!",
        "💕 Чамгүйгээр миний ертөнц хоосон",
        "💘 Чиний инээмсэглэл миний CPU-г халаадаг",
        "💗 Чи бол миний source code-ийн гол түлхүүр"
    };
    
public:
    HeartCode(string n) : name(n) {}
    
    void showLove() {
        cout << "\n💖 ========================================= 💖" << endl;
        cout << "💖     C++ ХАЙРЫН СУПЕР КОД     💖" << endl;
        cout << "💖 ========================================= 💖\n" << endl;
        
        for (int i = 0; i < 10; i++) {
            string msg = loveMessages[rand() % loveMessages.size()];
            cout << msg << " -> " << name << "!" << endl;
            this_thread::sleep_for(chrono::milliseconds(200));
        }
        
        cout << "\n✨ " << name << ", чи гайхалтай! ✨" << endl;
    }
};

int main() {
    srand(time(0));
    HeartCode myHeart("Чи");
    myHeart.showLove();
    return 0;
}