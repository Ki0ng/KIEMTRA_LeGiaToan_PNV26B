import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Student = {
    name: string;
    phoneNumber: string;
}

const DATA = [
    { name: 'Nguyen Van A', phoneNumber: '0123456789' },
    { name: 'Tran Thi B', phoneNumber: '0987654321' },
];

const StudentItem = ({ item, onDelete, onEdit }: { item: Student, onDelete: (id: string) => void, onEdit: (item: Student) => void}) => {
  return (
    <View style={styles.item}>
        <View style={styles.info}>
            <View style={styles.textRow}>            
            <Ionicons name="person-circle-outline" size={22} color="#ffe225ff" style={{ marginRight: 6 }} />
                <Text style={styles.name}>{item.name}</Text> 
                <Text style={styles.separator}> - </Text>
                <Text style={styles.phone}>{item.phoneNumber}</Text>
            </View>
        </View>

        <View style={styles.actions}>
            <TouchableOpacity onPress={() => onDelete(item.name)}>
                <Ionicons name="trash-outline" size={22} color="#48f06cff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onEdit(item)}>
                <Ionicons name="create-outline" size={22} color="#ff0000ff" />
            </TouchableOpacity>
        </View>
    </View>
  )
}

const KIEMTRA_LeGiaToan_PNV26B = () => {
    const [students, setStudents] = React.useState<Student[]>(DATA);
    const [student, setStudent] = React.useState({ name: '', phoneNumber: '' });
    const [error, setError] = React.useState('');
    const [search, setSearch] = React.useState('');
    const [edit, setEdit] = React.useState<string | null>(null);
    const [status, setStatus] = React.useState('');
    const [searchStatus, setSearchStatus] = React.useState('');

    const handleDelete = (id: string) => {
        setStudents(prev => prev.filter(item => item.name !== id));  
    }
     const handleEdit = (item: Student) => {
        setStudent(item);
        setEdit(item.name);
        setError('');
    }
    const filteredStudents = students.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) || 
        item.phoneNumber.includes(search)
    );

    React.useEffect(() => {
        if (search === '') {
            setSearchStatus('');
        } else if (filteredStudents.length === 0) {
            setSearchStatus('⚠️ Không tìm thấy kết quả nào!');
        } else {
            setSearchStatus(`✅ Tìm thấy ${filteredStudents.length} kết quả`);
        }
    }, [search, filteredStudents]);
    
    return (
    <View style={styles.container}>
        <Text style={styles.header}>📒 Danh Bạ Cute</Text>
        <View style={styles.form}>        
            <TextInput 
                style={styles.input} 
                placeholder='🌸 Nhập tên' 
                placeholderTextColor="#999" 
                value={student.name}
                onChangeText={(text) => setStudent({ ...student, name: text })}    
            />
            <TextInput 
                style={styles.input} 
                placeholder='📞 Nhập số điện thoại' 
                placeholderTextColor="#999" 
                value={student.phoneNumber} 
                onChangeText={(text) => setStudent({ ...student, phoneNumber: text })}
            />
            <TouchableOpacity 
                style={styles.addButton}
                onPress={() => {
                    const name = student.name;
                    const phone = student.phoneNumber;

                    if (!name || !phone) {
                        setError('⚠️ Vui lòng nhập đầy đủ tên và số điện thoại!');
                        return;
                    }
                    if (name == Number(name).toString()) {
                        setError('⚠️ Tên không được là số!');
                        return;
                    }
                    if (name.length < 2) {
                        setError('⚠️ Tên phải có ít nhất 2 ký tự!');
                        return;
                    }
                    if (!/^\d{10}$/.test(phone)) {
                        setError('⚠️ Số điện thoại phải gồm đúng 10 chữ số!');
                        return;
                    } 

                    if (edit) {
                        setStudents(prev =>
                            prev.map(item =>
                                item.name === edit ? { name, phoneNumber: phone } : item
                            )
                        );
                        setEdit(null);
                        setStatus('✅ Cập nhật thành công!');
                    } else {
                        if (students.some(item => item.name.toLowerCase() === name.toLowerCase())) {
                            setError('⚠️ Tên này đã tồn tại trong danh bạ!');
                            return;
                        }
                        setStudents(prev => [...prev, { name, phoneNumber: phone }]);
                        setStatus('✅ Thêm mới thành công!');
                    }
                    setStudent({ name: '', phoneNumber: '' });
                    setError('');
                }}>
                    
                <Text style={[styles.addText]}>
                    {edit ? 'Cập nhật' : '+ Thêm'}
                </Text>
            </TouchableOpacity>
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <TextInput 
                style={styles.input} 
                placeholder='🔍 Tìm kiếm...' 
                placeholderTextColor="#999" 
                value={search}
                onChangeText={setSearch}    
            />
            {searchStatus ? <Text style={{textAlign:'center', color: filteredStudents.length === 0 ? '#ff3333' : '#007700', marginBottom: 4}}>{searchStatus}</Text> : null}
        </View>     
        <FlatList
            data={filteredStudents}
            keyExtractor={item => item.name}
            renderItem={({ item }) => <StudentItem item={item} onDelete={handleDelete} onEdit={handleEdit} />}
            contentContainerStyle={styles.list}
        />
    </View>
  )
}

export default KIEMTRA_LeGiaToan_PNV26B

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFEFF7',
        padding: 15,
    },
    header: {
        fontSize: 26,
        fontWeight: '700',
        color: '#FF69B4',
        textAlign: 'center',
        marginBottom: 10,
    },
    form: {
        backgroundColor: '#FFF',
        borderRadius: 15,
        padding: 15,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 15,
    },
    input: {
        height: 45,
        borderWidth: 1,
        borderColor: '#FFD6E0',
        borderRadius: 10,
        marginVertical: 6,
        paddingHorizontal: 12,
        backgroundColor: '#FFF8FB',
        fontSize: 16,
        color: '#333',
    },
    addButton: {
        backgroundColor: '#FF66A3',
        borderRadius: 10,
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 8,
    },
    addText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 'auto',
        gap: 15,
    },
    list: {
        paddingBottom: 20,
    },
    item: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FF66A3',
        marginVertical: 6,
        borderRadius: 10,
        padding: 10,
        elevation: 2,
    },
    textRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    info: {
        flex: 1,
        marginHorizontal: 8,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000ff',
    },
    phone: {
        fontSize: 14,
        color: '#000000ff',
    },
    separator: {
        color: '#000',
        fontSize: 15,
        marginHorizontal: 2,
    },
    error: {
        color: '#ff3333',
        fontWeight: '600',
        marginBottom: 6,
        textAlign: 'center',
    },
});