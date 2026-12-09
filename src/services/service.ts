import { pool } from "../config/database";
import { allowedFields } from "../shared/types";

export async function createUser(name:string,email:string,age:number) {
    const query = `INSERT INTO users (name,email,age)
    VALUES ($1,$2,$3)
    RETURNING *` 
    
    const values = [name,email,age];
    const result = await pool.query(query,values); 
    return result.rows[0];
}

export async function getUsers(currentPage:number,limit:number) {
    const offset = (currentPage-1) * limit;
    const values = [offset,limit]
    const query = `SELECT *,COUNT(*) OVER() AS total_count
    FROM users
    ORDER BY id ASC
    LIMIT $2 OFFSET $1`;
    const result = await pool.query(query,values);
    return result.rows
}

export async function getUser(id:string) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const values = [id];
    const result = await pool.query(query,values);
    return result.rows[0]
}

export async function deleteUser(id:string) {
    const query = 'DELETE FROM users WHERE id=$1'
    const values = [id];
    const result = await pool.query(query,values);
    return result.rowCount;
};


export async function updateUser(data:{name?:string,age?:number,email?:string,is_active?:boolean},id:string) {

    const fields:string[] = [];
    const values:(string |number | boolean)[]= [];
    
    let index = 1;
    for(const [key,value] of Object.entries(data)) {
        if(!allowedFields.includes(key as typeof allowedFields[number] )) {
            throw new Error('Invalid field');
        }

        if(value === undefined) continue;
        
        fields.push(`${key} = $${index}`);
        values.push(value);
        index++;
    }
    if(fields.length === 0) {
        throw new Error('No fileds provided for update');
    }
    values.push(id);
    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${index} RETURNING *`;
    let result = await pool.query(query,values);
    return result.rows;
}