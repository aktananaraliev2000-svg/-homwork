import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const skills = ['React Native', 'JavaScript', 'HTML', 'CSS', 'Git'];

const goals = [
  "React Native'ти мыкты үйрөнүү",
  'Биринчи мобилдик тиркемемди жасоо',
  'Англис тилин жакшыртуу',
  'Кесиптик портфолио түзүү',
];

const hobbies = ['Волейбол', 'Китеп окуу', 'Музыка', 'Саякат'];

export default function Index() {
  console.log('Мен жөнүндө экраны ачылды');

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Мен жөнүндө</Text>

      <View style={styles.card}>
        <Text style={styles.name}>Аты-жөнүңүздү бул жерге жазыңыз</Text>
        <Text style={styles.profession}>Окуучу · Мобилдик тиркемелерди үйрөнүп жатам</Text>
        <Text style={styles.info}>Шаар: шаарыңызды жазыңыз</Text>
        <Text style={styles.bio}>
          Мен программалоону үйрөнүп жатам. Мага сайттарды жана мобилдик
          тиркемелерди жасоо жагат. Келечекте күчтүү программист болгум келет.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Билимдерим ({skills.length})</Text>
        {skills.map((skill) => (
          <Text key={skill} style={styles.listItem}>
            {'\u2022'} {skill}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Максаттарым</Text>
        {goals.map((goal, index) => (
          <Text key={goal} style={styles.listItem}>
            {index + 1}. {goal}
          </Text>
        ))}
      </View>

      <View style={[styles.card, styles.hobbyCard]}>
        <Text style={styles.sectionTitle}>Хоббилерим</Text>
        {hobbies.map((hobby) => (
          <Text key={hobby} style={styles.listItem}>
            {'\u2022'} {hobby}
          </Text>
        ))}
      </View>

      <Text style={styles.footer}>React Native · Мен жөнүндө</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  content: {
    padding: 20,
    paddingTop: 24,
  },
  pageTitle: {
    color: '#0B1F3F',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderLeftColor: '#0F766E',
    borderLeftWidth: 4,
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
  },
  hobbyCard: {
    backgroundColor: '#E8F7F1',
    borderLeftColor: '#10B981',
  },
  name: {
    color: '#0B1F3F',
    fontSize: 22,
    fontWeight: 'bold',
  },
  profession: {
    color: '#C2410C',
    fontSize: 16,
    marginBottom: 8,
  },
  info: {
    color: '#334155',
    fontSize: 15,
    marginBottom: 2,
  },
  bio: {
    color: '#475569',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  sectionTitle: {
    color: '#0F766E',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  listItem: {
    color: '#1E293B',
    fontSize: 15,
    marginBottom: 4,
  },
  footer: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
});
