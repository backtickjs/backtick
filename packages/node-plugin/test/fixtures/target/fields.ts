export const labels: string[] = [];

class Base {
  set label(text: string) {
    labels.push(text);
  }
}

class Panel extends Base {
  label = "panel";
}

new Panel();
