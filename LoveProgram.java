import java.util.Random;

public class LoveProgram {
    private String[] messages = {
        "💖 Чи бол миний амьдралын хамгийн гоё код!",
        "💕 Чамд хайртай гэдэг бол миний default setting",
        "💘 Чиний дуу хоолой миний дуртай хөгжим",
        "💗 Чамтай хамт байх мөч бүр миний favorite memory"
    };
    
    public void showLove(String name) {
        System.out.println("\n☕ ========================================= ☕");
        System.out.println("☕     JAVA ХАЙРЫН СУПЕР КОД     ☕");
        System.out.println("☕ ========================================= ☕\n");
        
        Random rand = new Random();
        for (int i = 0; i < 12; i++) {
            String msg = messages[rand.nextInt(messages.length)];
            System.out.println(msg + " → " + name + "!");
            try {
                Thread.sleep(250);
            } catch (InterruptedException e) {}
        }
        System.out.println("\n✨ " + name + ", чи гайхалтай! ✨");
    }
    
    public static void main(String[] args) {
        LoveProgram love = new LoveProgram();
        love.showLove("Чи");
    }
}